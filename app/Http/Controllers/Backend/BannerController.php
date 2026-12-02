<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Banner;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;

class BannerController extends Controller
{
    public function listBanner()
    {
        $ln=\Session::get('language');
        $bannerlist = Banner::where('ln','=', $ln)->get();
        return 	view('dashboard.banner',['banners'=>$bannerlist]);
    }



    public function actionBanner()
    {
$ln=\Session::get('language');
        $bannerlist = Banner::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.banner',['banners'=>$bannerlist]);
    }


    public function statusBanner(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $bannerlist = Banner::find($id);
                $bannerlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/banner')->with('success', 'Banner Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $bannerlist = Banner::find($id);
                $bannerlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/banner')->with('success', 'Banner Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Banner::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/banner')->with('success', 'Banner Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $bannerlist = Banner::find($id);
        $bannerlist->update(array('status' => '1'));
        return redirect('admin-dashboard/banner')->with('success', 'Success! The Banner is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $bannerlist = Banner::find($id);
        $bannerlist->update(array('status' => '0'));
        return redirect('admin-dashboard/banner')->with('success', 'Success! The Banner is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $bannerlist = Banner::findOrFail($id);
        $bannerlist->delete();
        return redirect('admin-dashboard/banner')->with('success', 'Success! Banner is deleted successfully.');
    }








    public function Add()
    {

       
        return view('dashboard.add-edit-banner');

    }

    public function AddBanner(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/banner/add/new')
                ->withErrors($validator)
                ->withInput();
        }

$ln=\Session::get('language');
        $input = $request->all();
$input['ln'] = $ln;

       if($request->video!=''){
            $fpath = $request->file('video')->store('photos/shares/video');
            $input['video'] = $fpath;
        }
        else{
            $input['video']='';
        }


        $bannerdata=Banner::create($input);

        return redirect('admin-dashboard/banner')->with('success', 'Banner Added Successfully');
    }

    public function viewEditBanner(Request $request , $id)
    {
        //dd($id);
        $banners = Banner::find($id);
     
        return 	view('dashboard.add-edit-banner',compact('banners'));
    }

    public function editBanner(Request $request , $id)
    {
        //dd($request->all());

        $bannerlist = Banner::find($id);
        
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/banner/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();

          if($request->video!=''){
            $fpath = $request->file('video')->store('photos/shares/video');
            $input['video'] = $fpath;
        }
        else{
            $input['video']='';
        }

        
        $bannerlist->update($input);
        return redirect('admin-dashboard/banner')->with('success', 'Banner Update Successfully');
    }


}