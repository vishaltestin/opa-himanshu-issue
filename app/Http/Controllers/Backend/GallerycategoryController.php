<?php
namespace App\Http\Controllers\Backend;
use App\Gallery;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Gallerycategory;
use Sentinel;
use App\User;

class GallerycategoryController extends Controller
{
    public function listGallerycategory()
    {
        $categories = Gallerycategory::all();
        return 	view('dashboard.gallerycategory',['categories'=>$categories]);
    }



    public function actionGallerycategory()
    {

        $categorieslist = Gallerycategory::all();
//dd($user);
        return 	view('dashboard.gallerycategory',['categories'=>$categorieslist]);
    }


    public function statusGallerycategory(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $Gallerycategorylist = Gallerycategory::find($id);
                $Gallerycategorylist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/gallerycategory')->with('success', 'Gallerycategory Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $Gallerycategorylist = Gallerycategory::find($id);
                $Gallerycategorylist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/gallerycategory')->with('success', 'Gallerycategory Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Gallerycategory::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/gallerycategory')->with('success', 'Gallerycategory Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $Gallerycategorylist = Gallerycategory::find($id);
        $Gallerycategorylist->update(array('status' => '1'));
        return redirect('admin-dashboard/gallerycategory')->with('success', 'Success! The Gallerycategory is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $Gallerycategorylist = Gallerycategory::find($id);
        $Gallerycategorylist->update(array('status' => '0'));
        return redirect('admin-dashboard/gallerycategory')->with('success', 'Success! The Gallerycategory is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $Gallerycategorylist = Gallerycategory::findOrFail($id);
        $Gallerycategorylist->delete();
        return redirect('admin-dashboard/gallerycategory')->with('success', 'Success! Gallerycategory is deleted successfully.');
    }








    public function Add()
    {
        $parents = Gallerycategory::with('children')->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-gallerycategory',compact('parents'));

    }

    public function AddGallerycategory(Request $request)
    {

        // dd($request->all());
        $validator =Validator::make($request->all(), [
            'category_name' => 'required|string|max:255',
            'alias' => 'required|max:255|unique:gallerycategories',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/gallerycategory/add/new')
                ->withErrors($validator)
                ->withInput();
        }




        $input = $request->all();

        $alias=str_slug($input['alias'],'-');
        $input['alias'] = $alias;

        /*if($request->img!=''){
            $fpath = $request->file('img')->store('photos');
            $input['img'] = $fpath;
        }
        else{
            $input['img']='';
        }*/

        //dd($input);
        $Gallerycategorydata=Gallerycategory::create($input);

        return redirect('admin-dashboard/gallerycategory')->with('success', 'Gallerycategory Added Successfully');
    }



    public function viewEditGallerycategory(Request $request , $id)
    {
        //dd($id);
        $categories = Gallerycategory::find($id);
        $parents = Gallerycategory::with('children')->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-gallerycategory',compact('categories','parents'));
    }

    public function editGallerycategory(Request $request , $id)
    {
        //dd($request->all());

        $Gallerycategorylist = Gallerycategory::find($id);

        $validator =Validator::make($request->all(), [
            'category_name' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/gallerycategory/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

      /*  if($request->img!='')
        {
                

            $fpath = $request->file('img')->store('photos');
            $input['img'] = $fpath;
        }
*/


        $input = $request->all();




        $Gallerycategorylist->update($input);
        return redirect('admin-dashboard/gallerycategory')->with('success', 'Gallerycategory Update Successfully');
    }


}
