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
use App\Image;

class GalleryController extends Controller
{
    public function listGallery()
    {
        $gallery = Gallery::all();
        return 	view('dashboard.gallery',['gallery'=>$gallery]);
    }



    public function actionGallery()
    {

        $gallerylist = Gallery::all();
//dd($user);
        return 	view('dashboard.gallery',['gallery'=>$gallerylist]);
    }


    public function statusGallery(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $Gallerylist = Gallery::find($id);
                $Gallerylist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/gallery')->with('success', 'Gallery Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $Gallerylist = Gallery::find($id);
                $Gallerylist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/gallery')->with('success', 'Gallery Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Gallery::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/gallery')->with('success', 'Gallery Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $Gallerylist = Gallery::find($id);
        $Gallerylist->update(array('status' => '1'));
        return redirect('admin-dashboard/gallery')->with('success', 'Success! The Gallery is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $Gallerylist = Gallery::find($id);
        $Gallerylist->update(array('status' => '0'));
        return redirect('admin-dashboard/gallery')->with('success', 'Success! The Gallery is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $Gallerylist = Gallery::findOrFail($id);
        $Gallerylist->delete();
        return redirect('admin-dashboard/gallery')->with('success', 'Success! Gallery is deleted successfully.');
    }








    public function Add()
    {
        $gcategorys = Gallerycategory::all();
        $parents = Gallerycategory::with('children')->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-gallery',compact('gcategorys','parents'));

    }

    public function AddGallery(Request $request)
    {

        // dd($request->all());
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255|unique:galleries',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/gallery/add/new')
                ->withErrors($validator)
                ->withInput();
        }




        $input = $request->all();
        $alias=str_slug($input['alias'],'-');
        $input['alias'] = $alias;
        $Gallerydata=Gallery::create($input);



        return redirect('admin-dashboard/gallery')->with('success', 'Gallery Added Successfully');
    }



    public function viewEditGallery(Request $request , $id)
    {
        //dd($id);
        $gallery = Gallery::findOrFail($id);
        $gcategorys = Gallerycategory::all();
        $images=$gallery->images->all();
        $parents = Gallerycategory::with('children')->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-gallery',compact('gallery','gcategorys','images','parents'));
    }

    public function editGallery(Request $request , $id)
    {
        //dd($request->all());

        $Gallerylist = Gallery::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/gallery/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data


        $input = $request->all();
        $Gallerylist->update($input);



        return redirect('admin-dashboard/gallery')->with('success', 'Gallery Update Successfully');
    }


}
