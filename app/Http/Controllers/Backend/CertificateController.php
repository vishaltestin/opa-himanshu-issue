<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Certificate;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;

class CertificateController extends Controller
{

    public function listCertificate()
    {
        $ln=\Session::get('language');

        $artlist = Certificate::where('ln','=', $ln)->get();
        return 	view('dashboard.certificate',['articles'=>$artlist]);
    }

    public function actionCertificate()
    {
        $ln=\Session::get('language');
        $artlist = Certificate::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.certificate',['articles'=>$artlist]);
    }


    public function statusCertificate(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Certificate::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/certificate')->with('success', 'Certificate Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Certificate::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/certificate')->with('success', 'Certificate Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Certificate::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/certificate')->with('success', 'Certificate Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Certificate::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/certificate')->with('success', 'Success! The Certificate is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Certificate::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/certificate')->with('success', 'Success! The Certificate is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Certificate::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/certificate')->with('success', 'Success! Certificate is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();       
        return view('dashboard.add-edit-certificate', compact('acategorys'));

    }

    public function AddCertificate(Request $request)
    {
        $validator =Validator::make($request->all(), [           
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/certificate/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();       
        $input['ln'] = $ln;

         if($request->file!=''){
            $fpath = $request->file('file')->store('photos/shares/certificate');
            $input['file'] = $fpath;
        }
        else{
            $input['file']='';
        }




        $menudata=Certificate::create($input);

        return redirect('admin-dashboard/certificate')->with('success', 'Certificate Added Successfully');
    }

    public function viewEditCertificate(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Certificate::find($id);

       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();

        return 	view('dashboard.add-edit-certificate',compact('acategorys','articles'));
    }

    public function editCertificate(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Certificate::find($id);
        $validator =Validator::make($request->all(), [
                      'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-certificate/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();

           if($request->file!=''){

            if($artlist->file!='') {
                $file_path = public_path() . '/' . $artlist->file;
                unlink($file_path);
            }

            $fpath = $request->file('file')->store('photos/shares/certificate');
            $input['file'] = $fpath;

        }

        
        $artlist->update($input);
        return redirect('admin-dashboard/certificate')->with('success', 'Certificate Update Successfully');
    }

     


}