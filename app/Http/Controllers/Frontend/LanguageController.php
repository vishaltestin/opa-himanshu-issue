<?php

namespace App\Http\Controllers\Frontend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use App\User;
use Reminder;
use Mail;
use Sentinel;
use App\Language;
use Illuminate\Support\Facades\Session;

class LanguageController extends Controller
{


    public function GetLanguage(Request $request)
    {     
            
    $lang = Language::where('status','=', 1)->get();

if(is_null($lang)) 
{
return response()->json(['error' => true, 'message' => 'Language Not Found']);
}

   return response()->json(['success' => true, 'Language' => $lang]);     
        
        
    }

    public function ChangeLanguage(Request $request)
    {     



 $validator = Validator::make($request->all(), [
             'code' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }





            
    $lang = Language::where('status','=', 1)->where('code','=', $request->code)->first();

if(is_null($lang)) 
{
return response()->json(['error' => true, 'message' => 'Language Not Found']);
}
\Session::put('Language', $lang->code);

   return response()->json(['success' => true, 'Language' => $lang]);     
        
        
    }
    

    public function ChangeMode(Request $request)
    {    

 $validator = Validator::make($request->all(), [
             'mode' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->all()]);
        }

    \Session::put('role', $request->mode);
    return response()->json(['success' => true, 'role' => $request->mode]);      
        
    }

    

}
