<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Emailtemp;
use Sentinel;
use App\User;
use App\Emailcat;
use App\Eventtype;
class TempController extends Controller
{
    public function listTemp()
    {
        $testimonialslist = Emailtemp::all();
        return 	view('dashboard.temp',['temps'=>$testimonialslist]);
    }



    public function actionTemp()
    {

        $bannerlist = Emailtemp::all();
//dd($user);
        return 	view('dashboard.temp',['temps'=>$bannerlist]);
    }


    public function statusTemp(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $bannerlist = Emailtemp::find($id);
                $bannerlist->update(array('status' => '1'));
            }

            return redirect('dashboard/temp')->with('success', 'Emailtemp Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $bannerlist = Emailtemp::find($id);
                $bannerlist->update(array('status' => '0'));
            }
            return redirect('dashboard/temp')->with('success', 'Emailtemp Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Emailtemp::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('dashboard/temp')->with('success', 'Emailtemp Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $bannerlist = Emailtemp::find($id);
        $bannerlist->update(array('status' => '1'));
        return redirect('dashboard/temp')->with('success', 'Success! The Emailtemp is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $bannerlist = Emailtemp::find($id);
        $bannerlist->update(array('status' => '0'));
        return redirect('dashboard/temp')->with('success', 'Success! The Emailtemp is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $bannerlist = Emailtemp::findOrFail($id);
        $bannerlist->delete();
        return redirect('dashboard/temp')->with('success', 'Success! Emailtemp is deleted successfully.');
    }








    public function Add()
    {

 $parents = Eventtype::with('children')->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-temp', compact('parents'));

    }

    public function AddTemp(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('dashboard/temp/add/new')
                ->withErrors($validator)
                ->withInput();
        }


        $input = $request->all();

        $bannerdata=Emailtemp::create($input);

        return redirect('dashboard/temp')->with('success', 'Emailtemp Added Successfully');
    }

    public function viewEditTemp(Request $request , $id)
    {
        //dd($id);
        $temps = Emailtemp::find($id);
 $parents = Eventtype::with('children')->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-temp',compact('temps','parents'));
    }

    public function editTemp(Request $request , $id)
    {
        //dd($request->all());

        $bannerlist = Emailtemp::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('dashboard/temp/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        $bannerlist->update($input);
        return redirect('dashboard/temp')->with('success', 'Emailtemp Update Successfully');
    }


}
