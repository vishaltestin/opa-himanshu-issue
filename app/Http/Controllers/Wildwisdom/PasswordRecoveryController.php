<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use App\Models\WsUser;
use Carbon\Carbon;

class PasswordRecoveryController extends Controller
{
    /**
     * Step 1: Generate and Email the 6-digit Verification Code
     */
    public function sendVerificationCode(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:ws_users,email'
        ]);

        // Generate a random 6-digit code
        $code = rand(100000, 999999);

        // Store it in Laravel's built-in reset table (overwriting any old codes)
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $request->email],
            [
                'token' => $code, 
                'created_at' => Carbon::now()
            ]
        );

        // Send the email
        Mail::raw("Hello Explorer,\n\nYour password recovery code is: {$code}\n\nThis code will expire soon. If you did not request this, please ignore this email.", function($message) use ($request) {
            $message->to($request->email)->subject('WildWisdom Recovery Code');
        });

        return response()->json([
            'status' => 'success', 
            'message' => 'Verification code sent to your email.'
        ], 200);
    }

    /**
     * Step 2: Verify Code and Save New Password
     */
    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:ws_users,email',
            'code' => 'required|numeric|digits:6',
            'password' => 'required|string|min:8|confirmed',
        ]);

        // Find the recovery record
        $record = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->first();

        // Check if it exists AND matches the 6 digits
        if (!$record || (string)$record->token !== (string)$request->code) {
            return response()->json([
                'status' => 'error', 
                'message' => 'Invalid or expired verification code.'
            ], 400);
        }

        // Update the password
        WsUser::where('email', $request->email)->update([
            'password' => Hash::make($request->password)
        ]);

        // Burn the code so it can't be reused
        DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        return response()->json([
            'status' => 'success', 
            'message' => 'Password successfully updated!'
        ], 200);
    }

    /**
     * Step 1.5: Just verify the code is correct before showing the password screen
     */
    public function verifyCode(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code' => 'required|numeric|digits:6',
        ]);

        $record = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->first();

        if (!$record || (string)$record->token !== (string)$request->code) {
            return response()->json([
                'status' => 'error', 
                'message' => 'Invalid or expired verification code.'
            ], 400);
        }

        return response()->json([
            'status' => 'success', 
            'message' => 'Code verified!'
        ], 200);
    }
}