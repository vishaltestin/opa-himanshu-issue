<?php
namespace App\Http\Controllers\Backend;
use App\Event;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Eventcategory;
use Sentinel;
use App\User;

class EventcategoryController extends Controller
{
    public function listEventcategory()
    {
        $categories = Eventcategory::all();
        return 	view('dashboard.eventcategory',['categories'=>$categories]);
    }



    public function actionEventcategory()
    {

        $categorieslist = Eventcategory::all();
//dd($user);
        return 	view('dashboard.eventcategory',['categories'=>$categorieslist]);
    }


    public function statusEventcategory(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $Eventcategorylist = Eventcategory::find($id);
                $Eventcategorylist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/eventcategory')->with('success', 'Eventcategory Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $Eventcategorylist = Eventcategory::find($id);
                $Eventcategorylist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/eventcategory')->with('success', 'Eventcategory Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Eventcategory::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/eventcategory')->with('success', 'Eventcategory Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $Eventcategorylist = Eventcategory::find($id);
        $Eventcategorylist->update(array('status' => '1'));
        return redirect('admin-dashboard/eventcategory')->with('success', 'Success! The Eventcategory is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $Eventcategorylist = Eventcategory::find($id);
        $Eventcategorylist->update(array('status' => '0'));
        return redirect('admin-dashboard/eventcategory')->with('success', 'Success! The Eventcategory is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $Eventcategorylist = Eventcategory::findOrFail($id);
        $Eventcategorylist->delete();
        return redirect('admin-dashboard/eventcategory')->with('success', 'Success! Eventcategory is deleted successfully.');
    }








    public function Add()
    {
        $parents = Eventcategory::with('children')->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-eventcategory',compact('parents'));

    }

    public function AddEventcategory(Request $request)
    {

        // dd($request->all());
        $validator =Validator::make($request->all(), [
            'category_name' => 'required|string|max:255',
            'alias' => 'required|max:255|unique:eventcategories',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/eventcategory/add/new')
                ->withErrors($validator)
                ->withInput();
        }




        $input = $request->all();

        $alias=str_slug($input['alias'],'-');
        $input['alias'] = $alias;

        if($request->img!=''){
            $ipath = $request->file('img')->store('photos/shares/image');
            $input['img'] = $ipath;
        }
        else{
            $input['img']='';
        }

        //dd($input);
        $Eventcategorydata=Eventcategory::create($input);

        return redirect('admin-dashboard/eventcategory')->with('success', 'Eventcategory Added Successfully');
    }



    public function viewEditEventcategory(Request $request , $id)
    {
        //dd($id);
        $categories = Eventcategory::find($id);
        $parents = Eventcategory::with('children')->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-eventcategory',compact('categories','parents'));
    }

    public function editEventcategory(Request $request , $id)
    {
        //dd($request->all());

        $Eventcategorylist = Eventcategory::find($id);

        $validator =Validator::make($request->all(), [
            'category_name' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/eventcategory/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        if($request->img!='')
        {
            if($Eventcategorylist->img!=''){
                $image_path = public_path().'/'.$Eventcategorylist->img;
                unlink($image_path);
            }
            $ipath = $request->file('img')->store('photos/shares/image');
            $input['img'] = $ipath;
        }



        $input = $request->all();




        $Eventcategorylist->update($input);
        return redirect('admin-dashboard/eventcategory')->with('success', 'Eventcategory Update Successfully');
    }


}
