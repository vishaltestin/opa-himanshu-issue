<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use App\User;
use Reminder;
use Mail;
use Sentinel;

class ForgotPasswordController extends Controller
{


  public function resetPassword($email, $resetCode)
  {


    $validator = Validator::make(
      ['email' => $email],
      ['email' => 'required|email|exists:users,email',],
      [
        'email.exists' => 'The selected email does not exist',
      ]
    );

    if ($validator->fails()) {
      return response()->json(['error' => $validator->errors()->all()]);
    }

    $user = User::whereEmail($email)->first();

    $reminder = Reminder::where('user_id', '=', $user->id)->first();
    //$reminder=Reminder::where('user_id', '=', $user->id)->where('completed', '=', 0)->first();
    if (is_null($reminder)) {
      return redirect('./login');
    }
    if ($reminder['code'] != '') {
      if ($resetCode == $reminder['code'])
        return \View::make('Frontend.reset-password');
      else
        return redirect('./login');
    } else {
      return redirect('./login');
    }
  }


  public function postResetPassword(Request $request, $email, $resetCode)
  {
    $recaptchaValidator = Validator::make($request->all(), [
      'g-recaptcha-response' => 'required|recaptchav3:reset_password,0.5'
    ]);

    if ($recaptchaValidator->fails()) {
      return redirect()->back()->withErrors($recaptchaValidator);
    }

    $privateKeyPath = storage_path('app/private_key.pem');
    $privateKey = file_get_contents($privateKeyPath);

    $decryptedPassword = '';
    $decryptedConfirm = '';

    $successPass = openssl_private_decrypt(base64_decode($request->password), $decryptedPassword, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);
    $successConf = openssl_private_decrypt(base64_decode($request->password_confirmation), $decryptedConfirm, $privateKey, OPENSSL_PKCS1_OAEP_PADDING);

    if (!$successPass || !$successConf) {
      // Return back to the blade view with an error
      return redirect()->back()->withErrors(['error' => 'Security Validation Failed. Invalid payload.']);
    }

    // --- 3. INJECT PLAINTEXT BACK INTO REQUEST ---
    $request->merge([
      'password' => trim($decryptedPassword),
      'password_confirmation' => trim($decryptedConfirm)
    ]);

    // --- 4. YOUR EXISTING VALIDATION ---
    $passwordValidator = Validator::make($request->all(), [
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
      'password_confirmation' => 'required|min:8'
    ], [
      'password.regex' => 'Password must include uppercase, lowercase, number and special character.'
    ]);

    if ($passwordValidator->fails()) {
      return redirect()->back()->withErrors($passwordValidator);
    }

    $user = User::whereEmail($email)->first();

    /*if(count($user)==0)
            abort(404);*/
    $sentinelUser = Sentinel::findById($user->id);
    $reminder = Reminder::where('user_id', '=', $user->id)->first();
    //$reminder=Reminder::where('user_id', '=', $user->id)->where('completed', '=', 0)->first();
    if (is_null($reminder)) {
      return redirect('./login');
    }

    if ($reminder['code'] != '') {

      if ($resetCode == $reminder['code']) {
        //dd($resetCode);
        Reminder::Complete($sentinelUser, $resetCode, $request->password);

        return redirect('login')->with('success', 'Please Login with new password');
      }
    } else {
      return redirect('./login');
    }
  }





  public function postForgotPassword(Request $request)
  {

    if (is_numeric($request->user)) {

      $validator = Validator::make($request->all(), [
        'user' => 'required|digits:10|numeric|exists:registers,mobile',
        'g-recaptcha-response' => 'required|recaptchav3:forgot_password,0.5'
      ], [

        'user.digits' => 'Mobile must be 10 digits.',
        'user.numeric' => 'Mobile must be a number.',
        'user.required' => 'Mobile field is required.'
      ]);

      if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
      }



      $uid = User::select("users.*", "registers.user_id", "registers.mobile")->join("registers", "registers.user_id", "=", "users.id")->where('registers.mobile', '=', $request->user)->first();

      $user = User::select("users.*")->join("registers", "registers.user_id", "=", "users.id")->where('registers.mobile', '=', $request->user)->first();
    } else {



      $validator = Validator::make($request->all(), [
        'user' => 'required|string|email|max:255|exists:users,email',
      ]);

      if ($validator->fails()) {
        return response()->json(['error' => $validator->errors()->all()]);
      }




      $uid = User::select("users.*", "registers.user_id", "registers.mobile")->join("registers", "registers.user_id", "=", "users.id")->where('users.email', '=', $request->user)->first();

      $user = User::whereEmail($uid->email)->first();
    }



    if (!$user) {
      return response()->json(['error' => true, 'message' => 'Invalid email id or mobile number']);
    }

    $sentinelusers = Sentinel::findById($user->id);

    $reminder = Reminder::exists($sentinelusers) ?: Reminder::create($sentinelusers);


    if (!Reminder::exists($sentinelusers)) {
      $url = env('APP_URL') . '/reset/' . $uid['email'] . '/' . $reminder->code;

      $sms = urlencode("Forgot your password? Don’t worry, it happens to the best of us. Change your password by hitting the link. If you did not request to change your password, simply ignore this message. " . url . " One Planet Academy");
      $urls = "http://websms.kcswebtech.com/sms/api?action=send-sms&api_key=adtu&to=91" . $uid['mobile'] . "&from=ADTUIN&sms=" . $sms;
      $fp = fopen($urls, "r");
      fclose($fp);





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
  "to": "' . $uid['mobile'] . '",
  "type": "template",
  "template": {
    "name": "forgot_password_opa",
    "language": { "code": "en" },
    "components": [
      {
        "type": "body",
        "parameters": [
          {
            "type": "text",
             "text": "' . $url . '"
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






      $this->sendEmail($user, $reminder->code);

      return response()->json(['success' => true, 'message' => 'Reset code has been sent to your registered email id and mobile number.']);
    } else {

      $reminder = Reminder::where('user_id', '=', $user->id)->first();

      $url = env('APP_URL') . '/reset/' . $uid['email'] . '/' . $reminder->code;



      $sms = urlencode("Forgot your password? Don’t worry, it happens to the best of us. Change your password by hitting the link. If you did not request to change your password, simply ignore this message. " . $url . " One Planet Academy");
      $urls = "http://websms.kcswebtech.com/sms/api?action=send-sms&api_key=adtu&to=91" . $uid['mobile'] . "&from=ADTUIN&sms=" . $sms;
      $fp = fopen($urls, "r");
      fclose($fp);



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
  "to": "' . $uid['mobile'] . '",
  "type": "template",
  "template": {
    "name": "forgot_password_opa",
    "language": { "code": "en" },
    "components": [
      {
        "type": "body",
        "parameters": [
          {
            "type": "text",
             "text": "' . $url . '"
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


      $this->sendEmail($user, $reminder->code);
      return response()->json(['success' => true, 'message' => 'Reset code has been sent to your registered email id and mobile number.']);
    }
  }



  private function sendEmail($user, $code)
  {
    Mail::send('Frontend.forgot-password', [
      'user' => $user,
      'code' => $code
    ], function ($message) use ($user) {
      $message->to($user->email);
      $message->subject("Hello $user->first_name, reset your password.");
    });
  }
}
