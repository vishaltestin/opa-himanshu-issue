<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Blogcategory;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
class BlogcategoryController extends Controller
{
    public function listBlogcategory()
    {
        $ln=\Session::get('language');
        $categories = Blogcategory::where('ln','=', $ln)->get();
        return 	view('dashboard.blog-category',['categories'=>$categories]);
    }



    public function actionBlogcategory()
    {
$ln=\Session::get('language');
        $categorieslist = Blogcategory::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.blog-category',['categories'=>$categorieslist]);
    }


    public function statusBlogcategory(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $Blogcategorylist = Blogcategory::find($id);
                $Blogcategorylist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/blog-category')->with('success', 'Blogcategory Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $Blogcategorylist = Blogcategory::find($id);
                $Blogcategorylist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/blog-category')->with('success', 'Blogcategory Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Blogcategory::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/blog-category')->with('success', 'Blogcategory Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $Blogcategorylist = Blogcategory::find($id);
        $Blogcategorylist->update(array('status' => '1'));
        return redirect('admin-dashboard/blog-category')->with('success', 'Success! The Blogcategory is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $Blogcategorylist = Blogcategory::find($id);
        $Blogcategorylist->update(array('status' => '0'));
        return redirect('admin-dashboard/blog-category')->with('success', 'Success! The Blogcategory is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $Blogcategorylist = Blogcategory::findOrFail($id);
        $Blogcategorylist->delete();
        return redirect('admin-dashboard/blog-category')->with('success', 'Success! Blogcategory is deleted successfully.');
    }








    public function Add()
    {

        return view('dashboard.add-edit-blog-category');

    }

    public function AddBlogcategory(Request $request)
    {

        // dd($request->all());
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'slug' => 'required|max:255|unique:blogcategories',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/blog-category/add/new')
                ->withErrors($validator)
                ->withInput();
        }


$ln=\Session::get('language');

        $input = $request->all();

        $alias=str_slug($input['slug'],'-');
        $input['slug'] = $alias;
 $input['ln'] = $ln;

        if($request->image!=''){
            $ipath = $request->file('image')->store('photos/shares/image');
            $input['image'] = $ipath;
        }
        else{
            $input['image']='';
        }

        //dd($input);
        $Blogcategorydata=Blogcategory::create($input);

        return redirect('admin-dashboard/blog-category')->with('success', 'Blogcategory Added Successfully');
    }



    public function viewEditBlogcategory(Request $request , $id)
    {
        //dd($id);
        $categories = Blogcategory::find($id);

        return 	view('dashboard.add-edit-blog-category',compact('categories'));
    }

    public function editBlogcategory(Request $request , $id)
    {
        //dd($request->all());

        $Blogcategorylist = Blogcategory::find($id);

        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/blog-category/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();


        if($request->image!='')
        {
            if($Blogcategorylist->image!=''){
                $image_path = public_path().'/'.$Blogcategorylist->image;
                unlink($image_path);
            }
            $ipath = $request->file('image')->store('photos/shares/image');
            $input['image'] = $ipath;
        }


        $Blogcategorylist->update($input);
        return redirect('admin-dashboard/blog-category')->with('success', 'Blogcategory Update Successfully');
    }


}