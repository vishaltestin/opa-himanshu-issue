<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Sentinel;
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
use App\UniqueCode;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class UserController extends Controller
{


    public function postSignup(Request $request)

    {


        $privateKeyPath = storage_path('app/private_key.pem');
        $privateKey = file_get_contents($privateKeyPath);

        $decryptedPassword = '';
        $decryptedConfirm = '';

        $successPass = openssl_private_decrypt(base64_decode($request->password), $decryptedPassword, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);
        $successConf = openssl_private_decrypt(base64_decode($request->password_confirmation), $decryptedConfirm, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);

        if (!$successPass || !$successConf) {
            return response()->json(['error' => ['Security Validation Failed. Invalid payload.']]);
        }

        $request->merge([
            'password' => trim($decryptedPassword),
            'password_confirmation' => trim($decryptedConfirm)
        ]);

        $validator = Validator::make(
            $request->all(),
            [

                // 'first_name' => 'required|string|regex:/^[a-zA-Z ]+$/u|max:255',

                'email' => 'required|string|email|max:255|unique:users',

                'country_code' => 'required|min:4|numeric',

                'mobile' => 'required|digits_between:5,15|numeric|unique:registers',

                'password' => [
                    'required',
                    'string',
                    'min:8',
                    'confirmed',
                    'regex:/[a-z]/',
                    'regex:/[A-Z]/',
                    'regex:/[0-9]/',
                    'regex:/[@$!%*#?&]/'
                ],

                'role' => 'required|string|in:student,teacher,citizen',

                'g-recaptcha-response' => 'required|recaptchav3:signup,0.1',

                'status' => 'required|in:0,1',
            ],
            [
                'password.required' => 'Password is required.',
                'password.min' => 'Password must be at least 8 characters.',
                'password.confirmed' => 'Password confirmation does not match.',
                'password.regex' => 'Password must include uppercase, lowercase, number and special character.'
            ]
        );



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }



        //dd($request->all());



        $user = Sentinel::registerAndActivate($request->all());



        $role = Sentinel::findRoleBySlug($request->role);

        $role->users()->attach($user);







        $loginDetails = array(

            'email' => $request->email,

            'password' => $request->password

        );

        Sentinel::authenticate($loginDetails);







        $register = $request->all();



        //dd($user->first_name);

        $register['status'] = 1;

        $register['user_id'] = $user->id;

        $register['email'] = $request->email;

        $register['mobile'] = $request->mobile;

        $register['country_code'] = $request->country_code;

        // $register['first_name'] = $user->first_name;

        $registers = Register::create($register);





        return response()->json([

            'success' => true,

            'message' => 'User Added successfully'

        ], 201);
    }


 

    public function SMSOTP(Request $request)

    {

        //dd($request->all());

        //echo $request->mobile;



        $mobile = $request->mobile;



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric|unique:registers',
            'g-recaptcha-response' => 'required|recaptchav3:otp,0.1',


        ], [

            'mobile.unique' => 'This mobile number has already been registered',

            'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }



        // 🔒 Max 3 OTPs in last 15 minutes
        $otpCount = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subMinutes(15))
            ->count();

        if ($otpCount >= 3) {
            return response()->json([
                'success' => false,
                'message' => 'Too many OTP requests. Try again after 15 minutes.'
            ], 429);
        }

        // 🔒 Block if OTP sent in last 60 seconds
        $recentOtp = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subSeconds(60))
            ->exists();

        if ($recentOtp) {
            return response()->json([
                'success' => false,
                'message' => 'Please wait 60 seconds before requesting another OTP.'
            ], 429);
        }





        $otps = random_int(100000, 999999);

        //\Session::put('opt', $otps);



        $otp['status'] = 1;

        $otp['email'] = $request->email;

        $otp['mobile'] = $request->mobile;

        $otp['otp'] = $otps;

        $otp = Otp::create($otp);



        $sms = urlencode("Use " . $otps . " as your sign-up OTP at WWF-Online Planet Academy WWF-India");

        $urls = "http://nimbusit.biz/api/SmsApi/SendSingleApi?UserID=digitalfuelbiz&Password=zoxp9937ZO&SenderID=WWFIND&Phno=" . $mobile . "&Msg=" . $sms . "&EntityID=1001783256314133837&TemplateID=1007347027482788930";



        $ch = curl_init();

        curl_setopt($ch, CURLOPT_URL, $urls);

        curl_setopt($ch, CURLOPT_POST, 1);

        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

        curl_setopt($ch, CURLOPT_TIMEOUT, 20);

        curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 20);

        curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Length: 0'));

        $output = curl_exec($ch);

        $err = curl_error($ch);

        curl_close($ch);



        return response()->json([

            'success' => true,

            'message' => 'OTP has been sent successfully'

        ], 201);
    }





    public function SMSOTPLoginWithEmail(Request $request)

    {

        //dd($request->all());

        //echo $request->mobile;



        $mobile = $request->mobile;



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric',
            'email' => 'required|string|email|max:255',
            'g-recaptcha-response' => 'required|recaptchav3:otp,0.1',

        ], [



            'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }



        // 🔒 Max 3 OTPs in last 15 minutes
        $otpCount = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subMinutes(15))
            ->count();

        if ($otpCount >= 3) {
            return response()->json([
                'success' => false,
                'message' => 'Too many OTP requests. Try again after 15 minutes.'
            ], 429);
        }

        // 🔒 Block if OTP sent in last 60 seconds
        $recentOtp = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subSeconds(60))
            ->exists();

        if ($recentOtp) {
            return response()->json([
                'success' => false,
                'message' => 'Please wait 60 seconds before requesting another OTP.'
            ], 429);
        }



        $otps = random_int(100000, 999999);

        //\Session::put('opt', $otps);



        $otp['status'] = 1;

        $otp['email'] = $request->email;

        $otp['mobile'] = $request->mobile;

        $otp['otp'] = $otps;

        $otp = Otp::create($otp);



        $sms = urlencode("Use " . $otps . " as your sign-up OTP at WWF-Online Planet Academy WWF-India");

        $urls = "http://nimbusit.biz/api/SmsApi/SendSingleApi?UserID=digitalfuelbiz&Password=zoxp9937ZO&SenderID=WWFIND&Phno=" . $mobile . "&Msg=" . $sms . "&EntityID=1001783256314133837&TemplateID=1007347027482788930";



        $ch = curl_init();

        curl_setopt($ch, CURLOPT_URL, $urls);

        curl_setopt($ch, CURLOPT_POST, 1);

        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

        curl_setopt($ch, CURLOPT_TIMEOUT, 20);

        curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 20);

        curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Length: 0'));

        $output = curl_exec($ch);

        $err = curl_error($ch);

        curl_close($ch);



        return response()->json([

            'success' => true,

            'message' => 'OTP has been sent successfully'

        ], 201);
    }


    public function SMSOTPLogin(Request $request)

    {

        //dd($request->all());

        //echo $request->mobile;



        $mobile = $request->mobile;



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric'

        ], [



            'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }





        // 🔒 Max 3 OTPs in last 15 minutes
        $otpCount = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subMinutes(15))
            ->count();

        if ($otpCount >= 3) {
            return response()->json([
                'success' => false,
                'message' => 'Too many OTP requests. Try again after 15 minutes.'
            ], 429);
        }

        // 🔒 Block if OTP sent in last 60 seconds
        $recentOtp = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subSeconds(60))
            ->exists();

        if ($recentOtp) {
            return response()->json([
                'success' => false,
                'message' => 'Please wait 60 seconds before requesting another OTP.'
            ], 429);
        }



        $otps = random_int(100000, 999999);

        //\Session::put('opt', $otps);



        $otp['status'] = 1;

        $otp['email'] = 'NA';

        $otp['mobile'] = $request->mobile;

        $otp['otp'] = $otps;

        $otp = Otp::create($otp);



        $sms = urlencode("Use " . $otps . " as your sign-up OTP at WWF-Online Planet Academy WWF-India");

        $urls = "http://nimbusit.biz/api/SmsApi/SendSingleApi?UserID=digitalfuelbiz&Password=zoxp9937ZO&SenderID=WWFIND&Phno=" . $mobile . "&Msg=" . $sms . "&EntityID=1001783256314133837&TemplateID=1007347027482788930";



        $ch = curl_init();

        curl_setopt($ch, CURLOPT_URL, $urls);

        curl_setopt($ch, CURLOPT_POST, 1);

        curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);

        curl_setopt($ch, CURLOPT_TIMEOUT, 20);

        curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 20);

        curl_setopt($ch, CURLOPT_HTTPHEADER, array('Content-Length: 0'));

        $output = curl_exec($ch);

        $err = curl_error($ch);

        curl_close($ch);



        return response()->json([

            'success' => true,

            'message' => 'OTP has been sent successfully'

        ], 201);
    }







    public function WhatsAppOTP(Request $request)

    {

        //dd($request->all());

        //echo $request->mobile;

        $mobile = $request->mobile;



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric|unique:registers'

        ], [

            'mobile.unique' => 'This mobile number has already been registered',

            'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }




        // 🔒 Max 3 OTPs in last 15 minutes
        $otpCount = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subMinutes(15))
            ->count();

        if ($otpCount >= 3) {
            return response()->json([
                'success' => false,
                'message' => 'Too many OTP requests. Try again after 15 minutes.'
            ], 429);
        }

        // 🔒 Block if OTP sent in last 60 seconds
        $recentOtp = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subSeconds(60))
            ->exists();

        if ($recentOtp) {
            return response()->json([
                'success' => false,
                'message' => 'Please wait 60 seconds before requesting another OTP.'
            ], 429);
        }










        $otps = random_int(100000, 999999);

        //\Session::put('opt', $otps);



        $otp['status'] = 1;

        $otp['email'] = $request->email;

        $otp['mobile'] = $request->mobile;

        $otp['otp'] = $otps;

        $otp = Otp::create($otp);



        $curl = curl_init();

        curl_setopt_array($curl, array(

            CURLOPT_URL => 'https://graph.facebook.com/v22.0/272001989339060/messages',

            CURLOPT_RETURNTRANSFER => true,

            CURLOPT_ENCODING => '',

            CURLOPT_MAXREDIRS => 10,

            CURLOPT_TIMEOUT => 0,

            CURLOPT_FOLLOWLOCATION => true,

            CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,

            CURLOPT_CUSTOMREQUEST => 'POST',

            CURLOPT_POSTFIELDS => '{

  "messaging_product": "whatsapp",

  "to": "' . $request->mobile . '",

  "type": "template",

  "template": {

    "name": "signup_otp2",

    "language": { "code": "en" },

    "components": [

      {

        "type": "body",

        "parameters": [

          {

            "type": "text",

             "text": "' . $otps . '"

          }

        ]

      }

    ]

  }

}',

            CURLOPT_HTTPHEADER => array(

                'Content-Type: application/json',

                'Authorization: Bearer EAAQcZCuPSgg0BQPfJy4Bla1qRA8Ahlxk2flNgASbAZACwhOmaZCn1ib6KBCq4qtLlQgMtV6esXAm0xUskLzErmqyjqETlTtoeAFNqmO8tSEQHsNgG6aZCxN3yZCu2bpWmp0cyaHZCGhOpMaRwK2fa4AKLNcyk3jzh0uyf7503j8tyCyvMnmqxkXacy0HRWMtifkAZDZD'

            ),

        ));



        $response = curl_exec($curl);



        curl_close($curl);

        //echo $response;





        return response()->json([

            'success' => true,

            'message' => 'OTP has been sent successfully'

        ], 201);
    }



    public function WhatsAppOTPLogin(Request $request)

    {

        //dd($request->all());

        //echo $request->mobile;

        $mobile = $request->mobile;



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric'

        ], [



            'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }


        // 🔒 Max 3 OTPs in last 15 minutes
        $otpCount = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subMinutes(15))
            ->count();

        if ($otpCount >= 3) {
            return response()->json([
                'success' => false,
                'message' => 'Too many OTP requests. Try again after 15 minutes.'
            ], 429);
        }

        // 🔒 Block if OTP sent in last 60 seconds
        $recentOtp = Otp::where('mobile', $mobile)
            ->where('created_at', '>=', Carbon::now()->subSeconds(60))
            ->exists();

        if ($recentOtp) {
            return response()->json([
                'success' => false,
                'message' => 'Please wait 60 seconds before requesting another OTP.'
            ], 429);
        }







        $otps = random_int(100000, 999999);

        //\Session::put('opt', $otps);



        $otp['status'] = 1;

        $otp['email'] = 'NA';

        $otp['mobile'] = $request->mobile;

        $otp['otp'] = $otps;

        $otp = Otp::create($otp);



        $curl = curl_init();

        curl_setopt_array($curl, array(

            CURLOPT_URL => 'https://graph.facebook.com/v22.0/272001989339060/messages',

            CURLOPT_RETURNTRANSFER => true,

            CURLOPT_ENCODING => '',

            CURLOPT_MAXREDIRS => 10,

            CURLOPT_TIMEOUT => 0,

            CURLOPT_FOLLOWLOCATION => true,

            CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,

            CURLOPT_CUSTOMREQUEST => 'POST',

            CURLOPT_POSTFIELDS => '{

  "messaging_product": "whatsapp",

  "to": "' . $request->mobile . '",

  "type": "template",

  "template": {

    "name": "signup_otp2",

    "language": { "code": "en" },

    "components": [

      {

        "type": "body",

        "parameters": [

          {

            "type": "text",

             "text": "' . $otps . '"

          }

        ]

      }

    ]

  }

}',

            CURLOPT_HTTPHEADER => array(

                'Content-Type: application/json',

                'Authorization: Bearer EAAQcZCuPSgg0BQPfJy4Bla1qRA8Ahlxk2flNgASbAZACwhOmaZCn1ib6KBCq4qtLlQgMtV6esXAm0xUskLzErmqyjqETlTtoeAFNqmO8tSEQHsNgG6aZCxN3yZCu2bpWmp0cyaHZCGhOpMaRwK2fa4AKLNcyk3jzh0uyf7503j8tyCyvMnmqxkXacy0HRWMtifkAZDZD'

            ),

        ));



        $response = curl_exec($curl);



        curl_close($curl);

        //echo $response;





        return response()->json([

            'success' => true,

            'message' => 'OTP has been sent successfully'

        ], 201);
    }





    public function OTPCheck(Request $request)

    {

        //dd($request->all());

        $validator = Validator::make($request->all(), [

            'otp' => 'required|min:6|numeric',
            'email' => 'required|string|email|max:255',
            'mobile' => 'required|min:10|numeric'

        ], [

            'otp.required' => 'OTP field is required',

            'otp.numeric' => 'OTP must be 6 digit number.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }

        $otps = Otp::where('otp', '=', $request->otp)->where('email', '=', $request->email)->where('mobile', '=', $request->mobile)->where('status', '=', 1)->count();



        $otps1 = Otp::where('otp', '=', $request->otp)->where('email', '=', $request->email)->where('mobile', '=', $request->mobile)->where('status', '=', 1)->orderBy('id', 'DESC')->first();



        //dd($otps);



        //echo $otps1['created_at'];

        if ($otps > 0) {

            $to = $otps1->created_at;

            $from = date('Y-m-d H:i:s');

            $diff_in_hours = $to->diffInMinutes($from);
        } else {

            $diff_in_hours = 0;
        }



        if ($diff_in_hours < 5) {



            if ($otps == 1) {

                return response()->json(['success' => true, 'message' => 'OTP authentication has been successful']);
            } else {

                return response()->json(['error' => true, 'message' => 'Please Enter Correct OTP']);
            }
        } else {



            if ($otps == 1) {

                return response()->json(['error' => true, 'message' => 'Your OTP has been expired.']);
            } else {

                return response()->json(['error' => true, 'message' => 'Please Enter Correct OTP']);
            }
        }
    }





    public function OTPCheckandLogin(Request $request)

    {

        //dd($request->all());

        $validator = Validator::make($request->all(), [

            'otp' => 'required|min:6|numeric',
            'mobile' => 'required|min:10|numeric'

        ], [

            'otp.required' => 'OTP field is required',

            'otp.numeric' => 'OTP must be 6 digit number.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }







        $otps = Otp::where('otp', '=', $request->otp)->where('email', '=', 'NA')->where('mobile', '=', $request->mobile)->where('status', '=', 1)->count();



        $otps1 = Otp::where('otp', '=', $request->otp)->where('email', '=', 'NA')->where('mobile', '=', $request->mobile)->where('status', '=', 1)->orderBy('id', 'DESC')->first();



        //dd($otps);



        //echo $otps1['created_at'];

        if ($otps > 0) {

            $to = $otps1->created_at;

            $from = date('Y-m-d H:i:s');

            $diff_in_hours = $to->diffInMinutes($from);
        } else {

            $diff_in_hours = 0;
        }



        if ($diff_in_hours < 5) {



            if ($otps == 1) {



                $reg = Register::where('mobile', '=', $request->mobile)->first();

                $user = Sentinel::findUserById($reg->user_id);

                // Login user (passwordless)

                Sentinel::login($user, true);

                return response()->json(['success' => true, 'message' => 'Login successful']);
            } else {

                return response()->json(['error' => true, 'message' => 'Please Enter Correct OTP']);
            }
        } else {



            if ($otps == 1) {

                return response()->json(['error' => true, 'message' => 'Your OTP has been expired.']);
            } else {

                return response()->json(['error' => true, 'message' => 'Please Enter Correct OTP']);
            }
        }
    }







    public function ChangePassword(Request $request)
    {

        $recaptchaValidator = Validator::make($request->all(), [
            'g-recaptcha-response' => 'required|recaptchav3:change_password,0.1'
        ]);

        if ($recaptchaValidator->fails()) {
            return response()->json(['error' => $recaptchaValidator->errors()->all()], 422);
        }

        $privateKeyPath = storage_path('app/private_key.pem');
        $privateKey = file_get_contents($privateKeyPath);

        $decryptedOld = '';
        $decryptedNew = '';
        $decryptedConf = '';

        $successOld = openssl_private_decrypt(base64_decode($request->old_password), $decryptedOld, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);
        $successNew = openssl_private_decrypt(base64_decode($request->password), $decryptedNew, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);
        $successConf = openssl_private_decrypt(base64_decode($request->password_confirmation), $decryptedConf, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);

        if (!$successOld || !$successNew || !$successConf) {
            return response()->json(['error' => ['Security Validation Failed. Invalid payload.']], 422);
        }

        $request->merge([
            'old_password' => trim($decryptedOld),
            'password' => trim($decryptedNew),
            'password_confirmation' => trim($decryptedConf)
        ]);

        $validator = Validator::make($request->all(), [
            'old_password' => 'required|string|min:6',
            'password' => [
                'required',
                'string',
                'min:8',
                'confirmed',
                'regex:/[a-z]/',
                'regex:/[A-Z]/',
                'regex:/[0-9]/',
                'regex:/[@$!%*#?&]/'
            ]

        ], [
            'password.required' => 'Password is required.',
            'password.min' => 'Password must be at least 8 characters.',
            'password.confirmed' => 'Password confirmation does not match.',
            'password.regex' => 'Password must include uppercase, lowercase, number and special character.'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'error' => $validator->errors()->all()
            ], 422);
        }

        $hasher = Sentinel::getHasher();
        $user = Sentinel::getUser();

        // ðŸ”’ Check old password
        if (!$hasher->check($request->old_password, $user->password)) {
            return response()->json([
                'error' => true,
                'message' => 'Incorrect Old Password'
            ], 422);
        }

        // ðŸ”’ Prevent same password reuse
        if ($hasher->check($request->password, $user->password)) {
            return response()->json([
                'error' => true,
                'message' => 'New password must be different from old password'
            ], 422);
        }

        // ðŸ”’ Update password
        Sentinel::update($user, [
            'password' => $request->password
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Password Updated Successfully'
        ]);
    }


    public function GetUserData(Request $request)

    {



        if (Sentinel::check()) {

            // Sentinel::getUser()->id;

            $id = Sentinel::getUser()->id;

            $user = Sentinel::findUserById($id);



            $role = Sentinel::getUser()->roles()->first()->slug;



            $reg = Register::where('user_id', '=', $user->id)->first();



            return response()->json(['success' => true, 'user' => $user, 'role' => $role, 'register' => $reg]);
        } else {

            return response()->json(['error' => true, 'message' => 'User Not Found']);
        }
    }













    public function CheckEmail(Request $request)

    {



        $validator = Validator::make($request->all(), [

            'email' => 'required|string|email|max:255|unique:users',

        ], [

            'email.unique' => 'This email id has already been registered',

            'mobile.required' => 'Email field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }



        return response()->json(['success' => true]);
    }







    public function CheckMobile(Request $request)

    {



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric|unique:registers'

        ], [

            'mobile.unique' => 'This mobile number has already been registered',

            'mobile.digits_between' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }







        return response()->json(['success' => true]);
    }











    public function postProfile(Request $request)

    {



        $validator = Validator::make($request->all(), [


            'name' => 'required|string|max:255|regex:/^[A-Za-z0-9\s]+$/',
            // 'state' => 'required|string|max:255',
            // 'gender' => 'required|string',
            // 'age' => 'required|numeric',
            // 'grade' => 'required|string',
            // 'school_name' => 'required|string|regex:/^[\p{L}0-9 .,&()\'\-]+$/u|max:255',
            'unique_code' => 'required|string|in:yes,no',
            'code' => 'required|string',
            // 'bio' => 'required|string',
            'g-recaptcha-response' => 'required|recaptchav3:welcome_profile,0.1',


        ], [

            'name.required' => 'Name field is required'

        ]);


$validator->after(function ($validator) use ($request) {
            if ($request->unique_code === 'yes') {

                $isValidCode = UniqueCode::where('code', $request->code)
                    ->where('status', '1')
                    ->exists();

                if (!$isValidCode) {
                    $validator->errors()->add('code', 'The provided unique code is invalid or does not exist.');
                }
            }
        });


        if ($validator->fails()) {

            return response()->json(['status' => 0, 'message' => $validator->errors()->first()]);
        }



        $id = Sentinel::getUser()->id;



        $user = Sentinel::findById($id);

        $credentials = [

            'first_name' => $request->name,

            'location' => $request->state,

        ];

        $users = Sentinel::update($user, $credentials);



        $register = Register::where('user_id', '=', $user->id)->first();

        $register->first_name = $request->name;

        // $register->Gender = $request->gender;

        // $register->age = $request->age;

        // $register->grade = $request->grade;

        // $register->school_name = $request->school_name;

        // $register->State = $request->state;

        $register->unique_code = $request->unique_code;

        $register->code = $request->code;

        // $register->bio = $request->bio;

        $register->save();







        $ret = [

            'status' => 1,

            "error" => null,



            'message' => "User Profile Update Successfully.",

        ];

        return response()->json($ret);
    }





    public function EditProfile(Request $request)
    {


        $validator = Validator::make($request->all(), [


            'name' => 'required|string|max:255|regex:/^[A-Za-z0-9\s]+$/',
            // 'gender' => 'required|string',
            // 'age' => 'required|numeric',
            // 'grade' => 'required|string',
            // 'school_name' => 'required|string|regex:/^[\p{L}0-9 .,&()\'\-]+$/u|max:255',
            'unique_code' => 'required|string|in:yes,no',
            'code' => 'required|string',
            // 'bio' => 'required|string',
            'g-recaptcha-response' => 'required|recaptchav3:welcome_profile,0.1',


        ]);


$validator->after(function ($validator) use ($request) {
            if ($request->unique_code === 'yes') {

                $isValidCode = UniqueCode::where('code', $request->code)
                    ->where('status', '1')
                    ->exists();

                if (!$isValidCode) {
                    $validator->errors()->add('code', 'The provided unique code is invalid or does not exist.');
                }
            }
        });


        if ($validator->fails()) {

            return response()->json(['status' => 0, 'message' => $validator->errors()->first()]);
        }



        $id = Sentinel::getUser()->id;

        $user = Sentinel::findById($id);


        $credentials = [

            'location' => $request->state,
            'first_name' => $request->name,

        ];

        $users = Sentinel::update($user, $credentials);



        $register = Register::where('user_id', '=', $user->id)->first();

        // $register->Gender = $request->gender;

        $register->first_name = $request->name;

        // $register->age = $request->age;

        // $register->grade = $request->grade;

        // $register->school_name = $request->school_name;

        // $register->State = $request->state;

        $register->unique_code = $request->unique_code;

        $register->code = $request->code;

        // $register->bio = $request->bio;

        $register->save();







        $ret = [

            'status' => 1,

            "error" => null,

            'message' => "User Profile Update Successfully.",

        ];

        return response()->json($ret);
    }



    public function EditProfileCitizen(Request $request)

    {


        $validator = Validator::make($request->all(), [


            'name' => 'required|string|max:255|regex:/^[A-Za-z0-9\s]+$/',
            // 'state' => 'required|string|max:255',
            // 'gender' => 'required|string',
            // 'age' => 'required|numeric',
            // 'grade' => 'required|string',
            // 'school_name' => 'required|string|regex:/^[\p{L}0-9 .,&()\'\-]+$/u|max:255',
            'unique_code' => 'required|string|in:yes,no',
            'code' => 'required|string',
            // 'bio' => 'required|string',
            'occupation' => 'required|string',
            'g-recaptcha-response' => 'required|recaptchav3:welcome_profile,0.1',


        ], [

            'name.required' => 'Name field is required'

        ]);
        
        $validator->after(function ($validator) use ($request) {
            if ($request->unique_code === 'yes') {

                $isValidCode = UniqueCode::where('code', $request->code)
                    ->where('status', '1')
                    ->exists();

                if (!$isValidCode) {
                    $validator->errors()->add('code', 'The provided unique code is invalid or does not exist.');
                }
            }
        });



        if ($validator->fails()) {

            return response()->json(['status' => 0, 'message' => $validator->errors()->first()]);
        }




        $id = Sentinel::getUser()->id;



        $user = Sentinel::findById($id);



        $credentials = [

            'first_name' => $request->name,

            'location' => $request->state,

        ];

        $users = Sentinel::update($user, $credentials);



        $register = Register::where('user_id', '=', $user->id)->first();

        $register->first_name = $request->name;

        // $register->Gender = $request->gender;

        // $register->age = $request->age;

        // $register->grade = $request->grade;

        // $register->school_name = $request->school_name;

        // $register->State = $request->state;

        $register->unique_code = $request->unique_code;

        $register->code = $request->code;

        // $register->bio = $request->bio;

        $register->occupation = $request->occupation;

        $register->save();







        $ret = [

            'status' => 1,

            "error" => null,



            'message' => "User Profile Update Successfully.",

        ];

        return response()->json($ret);
    }







    // public function postProfileImg(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'profile_img' => 'required|image|mimes:jpg,jpeg,png,gif|max:2048',
    //         'g-recaptcha-response' => 'required|recaptchav3:profile_image,0.1',
    //     ], [
    //         'profile_img.required' => 'Profile image is required.',
    //         'profile_img.image' => 'The file must be an image.',
    //         'profile_img.mimes' => 'Only JPG, JPEG, PNG and GIF formats are allowed.',
    //         'profile_img.max' => 'The file size must not exceed 2MB.',
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json([
    //             'status' => 0,
    //             'message' => $validator->errors()->first()
    //         ], 422);
    //     }

    //     $file = $request->file('profile_img');

        
    //     if ($file->getSize() > 2 * 1024 * 1024) {
    //         return response()->json([
    //             'status' => 0,
    //             'message' => 'File size exceeds 2MB'
    //         ], 422);
    //     }

        
    //     $finfo = finfo_open(FILEINFO_MIME_TYPE);
    //     $mime = finfo_file($finfo, $file->getPathname());
    //     finfo_close($finfo);

    //     $allowedMimeTypes = [
    //         'image/jpeg',
    //         'image/png',
    //         'image/gif'
    //     ];

    //     if (!in_array($mime, $allowedMimeTypes)) {
    //         return response()->json([
    //             'status' => 0,
    //             'message' => 'Invalid image file type'
    //         ], 422);
    //     }

       
    //     $extension = $file->getClientOriginalExtension();
    //     $filename = Str::uuid() . '.' . $extension;

      
    //     $fpath = $file->storeAs('photos/shares/profile', $filename);

        
    //     $id = Sentinel::getUser()->id;
    //     $register = Register::where('user_id', $id)->first();

    //     if (!$register) {
    //         return response()->json([
    //             'status' => 0,
    //             'message' => 'User not found'
    //         ], 404);
    //     }

        
    //     $register->avatar = $fpath;
    //     $register->save();

    //     return response()->json([
    //         'status' => 1,
    //         'error' => null,
    //         'message' => "User Profile Image Updated Successfully."
    //     ]);
    // }


public function postProfileImg(Request $request)
    {
        // 1. Define the strictly allowed avatars
        $allowedAvatars = [
            'photos/Avatars/avatar-1.png',
            'photos/Avatars/avatar-2.png',
            'photos/Avatars/avatar-3.png',
            'photos/Avatars/avatar-4.png',
            'photos/Avatars/avatar-5.png',
            'photos/Avatars/avatar-6.png',
        ];

        // 2. Validate the request
        $validator = Validator::make($request->all(), [
            'profile_img' => [
                'required',
                'string',
                Rule::in($allowedAvatars)
            ],
            'g-recaptcha-response' => 'required|recaptchav3:profile_image,0.1',
        ], [
            'profile_img.required' => 'Please select an avatar.',
            'profile_img.in' => 'Invalid avatar selection.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 0,
                'message' => $validator->errors()->first()
            ], 422);
        }

        // 3. Get user
        $id = Sentinel::getUser()->id;
        $register = Register::where('user_id', $id)->first();

        if (!$register) {
            return response()->json([
                'status' => 0,
                'message' => 'User not found'
            ], 404);
        }

        // 4. Save the selected avatar path
        $register->avatar = $request->input('profile_img');
        $register->save();

        return response()->json([
            'status' => 1,
            'error' => null,
            'message' => "User Profile Image Updated Successfully."
        ]);
    }






    // public function getCompletionPercentage(Request $request)

    // {

    //     $id = Sentinel::getUser()->id;



    //     $register = Register::where('user_id', '=', $id)->first();



    //     $percentage = $register->getCompletionPercentageAttribute();



    //     return response()->json(['success' => true, 'completion_percentage' => round($percentage)]);

    // }

    public function getCompletionPercentage(Request $request)
    {

        $user = Sentinel::getUser();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not authenticated'
            ], 401);
        }

        $register = Register::where('user_id', '=', $user->id)->first();

        if (!$register) {
            return response()->json([
                'success' => true,
                'completion_percentage' => 0,
                'message' => 'No registration data found'
            ]);
        }


        $percentage = $register->getCompletionPercentageAttribute();

        return response()->json([
            'success' => true,
            'completion_percentage' => round($percentage)
        ]);
    }







    public function PhoneChange(Request $request)

    {



        $validator = Validator::make($request->all(), [

            'mobile' => 'required|digits_between:5,15|numeric|unique:registers',
            'g-recaptcha-response' => 'required|recaptchav3:profile_image,0.1',

        ], [

            'mobile.unique' => 'This mobile number has already been registered',

            'mobile.digits' => 'Mobile number must be between 5 and 15 digits.',

            'mobile.numeric' => 'Mobile must be a number.',

            'mobile.required' => 'Mobile field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }



        $user = Sentinel::getUser();

        $register = Register::where('user_id', '=', $user->id)->first();

        $register->mobile = $request->mobile;

        $register->save();



        $ret = [

            'status' => 1,

            "error" => null,

            'message' => "User Mobile Update Successfully.",

        ];



        return response()->json($ret);
    }





    public function ChangeEmail(Request $request)

    {



        $validator = Validator::make($request->all(), [

            'email' => 'required|string|email|max:255|unique:users',
            'g-recaptcha-response' => 'required|recaptchav3:otp,0.1',

        ], [

            'email.unique' => 'This email id has already been registered',

            'email.required' => 'Email field is required.'

        ]);



        if ($validator->fails()) {

            return response()->json(['error' => $validator->errors()->all()]);
        }



        $user = Sentinel::getUser();

        $user->email = $request->email;

        $user->save();



        $register = Register::where('email', '=', $request->email)->first();

        $register->email = $request->email;

        $register->save();



        $ret = [

            'status' => 1,

            "error" => null,

            'message' => "User Email Update Successfully.",

        ];



        return response()->json($ret);
    }
}
