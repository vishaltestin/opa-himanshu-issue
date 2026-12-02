<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Sentinel;
use App\User;
use App\Language;
use Illuminate\Support\Facades\Session;

class LanguageController extends Controller
{
    public function listLanguage()
    {
        $list = Language::all();
        return 	view('dashboard.language',['languages'=>$list]);
    }



    public function actionLanguage()
    {

        $list = Language::all();
//dd($user);
        return 	view('dashboard.language',['languages'=>$list]);
    }


    public function statusLanguage(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $list = Language::find($id);
                $list->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/language')->with('success', 'Language Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $list = Language::find($id);
                $list->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/language')->with('success', 'Language Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Language::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/language')->with('success', 'Language Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $list = Language::find($id);
        $list->update(array('status' => '1'));
        return redirect('admin-dashboard/language')->with('success', 'Success! The Language is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $list = Language::find($id);
        $list->update(array('status' => '0'));
        return redirect('admin-dashboard/language')->with('success', 'Success! The Language is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $list = Language::findOrFail($id);
        $list->delete();
        return redirect('admin-dashboard/language')->with('success', 'Success! Language is deleted successfully.');
    }








    public function Add()
    {


        return view('dashboard.add-edit-language');

    }

    public function AddLanguage(Request $request)
    {
        $validator =Validator::make($request->all(), [    
            'name' => 'required|string|max:255',                       
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/language/add/new')
                ->withErrors($validator)
                ->withInput();
        }

        $input = $request->all();

        if($request->icon!=''){
            $ipath = $request->file('icon')->store('photos');
            $input['icon'] = $ipath;
        }
        else{
            $input['icon']='';
        }

        $data=Language::create($input);

        return redirect('admin-dashboard/language')->with('success', 'Language Added Successfully');
    }

    public function viewEditLanguage(Request $request , $id)
    {
        //dd($id);
        $languages = Language::find($id);

        return 	view('dashboard.add-edit-language',compact('languages'));
    }

    public function editLanguage(Request $request , $id)
    {
        //dd($request->all());

        $list = Language::find($id);

        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',                        
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/language/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();

        if($request->icon!=''){
            $ipath = $request->file('icon')->store('photos');
            $input['icon'] = $ipath;
        }
        else{
            $input['icon']=$request->old_icon;
        }

        $list->update($input);
        return redirect('admin-dashboard/language')->with('success', 'Language Update Successfully');
    }


    public function ChangeLanguage(Request $request)
    {

if($request->changeLanguage=='')
{
    return redirect('admin-dashboard')->with('error', 'Please Select Language');
}

        //dd($request->all());
        $language = Language::where('code','=',$request->changeLanguage)->first();
        //dd($language);
       
        \Session::put('language', $language->code);       
        
        return redirect('admin-dashboard')->with('success', 'Language Changed Successfully');
    }



}
