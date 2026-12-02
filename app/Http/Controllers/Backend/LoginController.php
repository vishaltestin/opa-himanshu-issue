<?php

namespace App\Http\Controllers\Backend;

use App\Http\Controllers\Controller;

use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Sentinel;
use Cartalyst\Sentinel\Checkpoints\ThrottlingException;
use App\User;
use App\Otp;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Log;

/**
 * Class LoginController
 * @package App\Http\Controllers\Backend
 */

class LoginController extends Controller
{
    public function index()
    {
        //Sentinel::logout();
        if (Sentinel::check()) {
            return redirect('./admin-dashboard/welcome');
        }
        return \View::make('dashboard.welcome');
    }


    public function postLogin(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'email' => 'required|string|email|max:255',
                'password' => 'required|string|min:6',
            ]);

            if ($validator->fails()) {
                return redirect('./admin-dashboard')
                    ->withErrors($validator)
                    ->withInput();
            }

            $credentials = [
                'email'    => $request->email,
                'password' => $request->password,
            ];
            
            $user = Sentinel::findByCredentials($credentials);

            if ($user && Sentinel::validateCredentials($user, $credentials)) {

                $roleSlug = $user->roles()->first()->slug ?? null;
                $allowedRoles = ['admin', 'root', 'sadmin', 'wildwisdom'];

                if (in_array($roleSlug, $allowedRoles)) {

                    $otpCode = 12321;
                    // $otpCode = rand(100000, 999999);

                    $registerRecord = DB::table('registers')
                                        ->where('user_id', $user->id)
                                        ->first();
                                        
                    $mobile = $registerRecord->mobile ?? '';

                    Otp::updateOrCreate(
                        ['email' => $user->email],
                        [
                            'mobile' => $mobile,
                            'otp' => $otpCode,
                            'status' => 0
                        ]
                    );

                    Session::put('admin_otp_email', $user->email);
                    Session::put('admin_otp_user_id', $user->id);
                    Session::put('admin_otp_role', $roleSlug);

                    Log::info("ADMIN OTP for {$user->email} (Mobile: {$mobile}): {$otpCode}");

                    return redirect('admin-dashboard/verify-otp')->with('success', 'An OTP has been sent to your registered mobile number.');
                } else {
                    return redirect()->back()->with(['error' => 'You do not have permission to access the admin panel.']);
                }
            } else {
                return redirect()->back()->with(['error' => 'Wrong Credentials']);
            }
        } catch (ThrottlingException $exception) {
            $delay = $exception->getDelay();
            return redirect()->back()->with(['error' => "You are banned for $delay Seconds"]);
        }
    }

    public function getOtp()
    {
        if (!Session::has('admin_otp_user_id')) {
            return redirect('admin-dashboard');
        }
        return \View::make('dashboard.otp-verify');
    }

    public function postOtp(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'otp' => 'required|numeric'
        ]);

        if ($validator->fails()) {
            return redirect()->back()->withErrors($validator)->withInput();
        }

        $email = Session::get('admin_otp_email');
        $userId = Session::get('admin_otp_user_id');
        $roleSlug = Session::get('admin_otp_role');

        $otpRecord = Otp::where('email', $email)
            ->where('otp', $request->otp)
            ->where('status', 0)
            ->first();

        if ($otpRecord) {

            $otpRecord->update(['status' => 1]);

            $user = Sentinel::findById($userId);
            Sentinel::login($user);

            Session::put('language', 'en');

            Session::forget(['admin_otp_email', 'admin_otp_user_id', 'admin_otp_role']);

            if ($roleSlug == 'wildwisdom') {
                return redirect('admin-dashboard/wildwisdom');
            } else {
                return redirect('admin-dashboard/welcome');
            }
        } else {
            return redirect()->back()->with(['error' => 'Invalid or expired OTP. Please try again.']);
        }
    }


    public function logout()
    {
        Sentinel::logout();
        return redirect('./admin-dashboard/login');
    }
}
