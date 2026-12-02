<?php
namespace App\Http\Controllers\Backend;
use App\Partner;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Sentinel;
use App\User;

class PartnerController extends Controller
{
    public function listPartner()
    {
        $partners = Partner::all();
        return 	view('dashboard.partner',['partners'=>$partners]);
    }



    public function actionPartner()
    {

        $partnerslist = Partner::all();
//dd($user);
        return 	view('dashboard.partner',['partners'=>$partnerslist]);
    }


    public function statusPartner(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $Partnerlist = Partner::find($id);
                $Partnerlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/partner')->with('success', 'Partner Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $Partnerlist = Partner::find($id);
                $Partnerlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/partner')->with('success', 'Partner Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Partner::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/partner')->with('success', 'Partner Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $Partnerlist = Partner::find($id);
        $Partnerlist->update(array('status' => '1'));
        return redirect('admin-dashboard/partner')->with('success', 'Success! The Partner is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $Partnerlist = Partner::find($id);
        $Partnerlist->update(array('status' => '0'));
        return redirect('admin-dashboard/partner')->with('success', 'Success! The Partner is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $Partnerlist = Partner::findOrFail($id);
        $Partnerlist->delete();
        return redirect('admin-dashboard/partner')->with('success', 'Success! Partner is deleted successfully.');
    }








    public function Add()
    {
       
        return view('dashboard.add-edit-partner');

    }

    public function AddPartner(Request $request)
    {

        // dd($request->all());
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',          
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/partner/add/new')
                ->withErrors($validator)
                ->withInput();
        }




        $input = $request->all();

       /* if($request->img!=''){
            $ipath = $request->file('img')->store('photos/shares/image');
            $input['img'] = $ipath;
        }
        else{
            $input['img']='';
        }*/

        //dd($input);
        $Partnerdata=Partner::create($input);

        return redirect('admin-dashboard/partner')->with('success', 'Partner Added Successfully');
    }



    public function viewEditPartner(Request $request , $id)
    {
        //dd($id);
        $partners = Partner::find($id);
      
        return 	view('dashboard.add-edit-partner',compact('partners'));
    }

    public function editPartner(Request $request , $id)
    {
        //dd($request->all());

        $Partnerlist = Partner::find($id);

        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/partner/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

       /* if($request->img!='')
        {
            if($Partnerlist->img!=''){
                $image_path = public_path().'/'.$Partnerlist->img;
                unlink($image_path);
            }
            $ipath = $request->file('img')->store('photos/shares/image');
            $input['img'] = $ipath;
        }*/



        $input = $request->all();




        $Partnerlist->update($input);
        return redirect('admin-dashboard/partner')->with('success', 'Partner Update Successfully');
    }


}
