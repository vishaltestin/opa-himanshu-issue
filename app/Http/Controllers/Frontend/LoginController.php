<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;

use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Sentinel;
use Cartalyst\Sentinel\Checkpoints\ThrottlingException;
use App\User;
use Illuminate\Support\Facades\DB;
use Activation;
use Session;
use Auth;
use Route;
use Hash;
use Mail;
use Carbon\Carbon;
use App\Register;
use App\Otp;

use Illuminate\Auth\Events\Logout;
use Illuminate\Support\Facades\Event;
use App\UserSession;


/**
 * Class LoginController
 * @package App\Http\Controllers\Backend
 */

class LoginController extends Controller
{



    public function postLogin(Request $request)
    {
        // dd($request->all());


        $field = filter_var($request->userid, FILTER_VALIDATE_EMAIL) ? 'email' : 'mobile';

        $privateKeyPath = storage_path('app/private_key.pem');
        $privateKey = file_get_contents($privateKeyPath);

        $encryptedPayload = base64_decode($request->password);
        $decryptedPassword = '';

        $success = openssl_private_decrypt($encryptedPayload, $decryptedPassword, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);

        if (!$success) {
            return response()->json(['error' => true, 'message' => 'Security Validation Failed']);
        }


        try {

            if ($field == 'email') {
                $validator = Validator::make($request->all(), [
                    'email' => 'required|string|email|max:255',
                    'password' => 'required|string',
                    'g-recaptcha-response' => 'required|recaptchav3:login,0.1'
                ]);
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }

                $cleanPassword = trim($decryptedPassword);

                $loginDetails = array(
                    'email' => $request->userid,
                    'password' => $cleanPassword
                );
                $user = Sentinel::authenticate($loginDetails);
            }

            if ($field == 'mobile') {
                $validator = Validator::make($request->all(), [
                    'mobile' => 'required|digits_between:5,15|numeric',
                    'password' => 'required|string',
                    'g-recaptcha-response' => 'required|recaptchav3:login,0.1'
                ], [
                    'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',
                    'mobile.numeric' => 'Mobile must be a number.',
                    'mobile.required' => 'Mobile field is required.'
                ]);

                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }

                $reg = Register::where('mobile', '=', $request->userid)->first();

                if (!$reg) {
                    return response()->json(['error' => true, 'message' => 'Wrong Credentials']);
                }

                $cleanPassword = trim($decryptedPassword);

                $loginDetails = array(
                    'email' => $reg->email,
                    'password' => $cleanPassword
                );
                $user = Sentinel::authenticate($loginDetails);
            }


            //dd(Sentinel::check());
            if (Sentinel::check()) {

                if (Sentinel::getUser()->roles()->first()->slug == 'student') {

                    \Session::put('role', 'student');
                    return response()->json([
                        'success' => true,
                        'message' => 'Welcome to Student Mode! Explore, Learn, and Grow.',
                        'role' => 'student'
                    ], 201);
                } elseif (Sentinel::getUser()->roles()->first()->slug == 'teacher') {
                    \Session::put('role', 'teacher');
                    return response()->json([
                        'success' => true,
                        'message' => 'Welcome to Educator Mode! Inspire, Teach, and Lead.',
                        'role' => 'teacher'
                    ], 201);
                } elseif (Sentinel::getUser()->roles()->first()->slug == 'citizen') {

                    \Session::put('role', 'citizen');
                    return response()->json([
                        'success' => true,
                        'message' => 'Welcome to Citizen Mode! Connect, Participate, and Engage.',
                        'role' => 'citizen'
                    ], 201);
                }
            } else {
                return response()->json(['error' => true, 'message' => 'Wrong Credentials']);
            }
        } catch (ThrottlingException $exception) {
            $delay = $exception->getDelay();
            return response()->json(['error' => true, 'message' => 'You are banned for $delay Seconds']);
        }
    }


    public function logout(Request $request)
    {
        $id = \Sentinel::getUser()->id ?? null;

        if ($id) {
            UserSession::where('user_id', $id)
                ->whereNull('ended_at')
                ->latest('last_activity_at')
                ->limit(1)
                ->update([
                    'ended_at' => now(),
                ]);
        }

        // 🔒 Logout user
        \Sentinel::logout();

        // 🔒 Invalidate session (VERY IMPORTANT)
        $request->session()->invalidate();

        // 🔒 Regenerate session token
        $request->session()->regenerateToken();

        // 🔒 Optional: Remove session cookie
        \Cookie::queue(\Cookie::forget('laravel_session'));

        return response()->json([
            'success' => true,
            'message' => 'Logout Successfully'
        ]);
    }
}
