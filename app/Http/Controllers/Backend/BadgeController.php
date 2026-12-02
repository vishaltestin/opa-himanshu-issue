<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Badge;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;

class BadgeController extends Controller
{

    public function listBadge()
    {
        $ln=\Session::get('language');

        $artlist = Badge::where('ln','=', $ln)->get();
        return 	view('dashboard.badge',['articles'=>$artlist]);
    }

    public function actionBadge()
    {
        $ln=\Session::get('language');
        $artlist = Badge::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.badge',['articles'=>$artlist]);
    }


    public function statusBadge(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Badge::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/badge')->with('success', 'Badge Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Badge::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/badge')->with('success', 'Badge Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Badge::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/badge')->with('success', 'Badge Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Badge::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/badge')->with('success', 'Success! The Badge is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Badge::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/badge')->with('success', 'Success! The Badge is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Badge::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/badge')->with('success', 'Success! Badge is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
       
        return view('dashboard.add-edit-badge', compact('acategorys'));

    }

    public function AddBadge(Request $request)
    {
        $validator =Validator::make($request->all(), [           
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/badge/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();       
        $input['ln'] = $ln;

         if($request->file!=''){
            $fpath = $request->file('file')->store('photos/shares/badge');
            $input['file'] = $fpath;
        }
        else{
            $input['file']='';
        }




        $menudata=Badge::create($input);

        return redirect('admin-dashboard/badge')->with('success', 'Badge Added Successfully');
    }

    public function viewEditBadge(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Badge::find($id);

       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();

        return 	view('dashboard.add-edit-badge',compact('acategorys','articles'));
    }

    public function editBadge(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Badge::find($id);

        $validator =Validator::make($request->all(), [
                      'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-badge/'.$id)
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

            $fpath = $request->file('file')->store('photos/shares/badge');
            $input['file'] = $fpath;

        }

        
        $artlist->update($input);
        return redirect('admin-dashboard/badge')->with('success', 'Badge Update Successfully');
    }

     


}