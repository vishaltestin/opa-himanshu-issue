<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Category;
use Sentinel;
use App\User;
class CategoryController extends Controller
{
    public function listCategory()
    {
        $categorylist = Category::all();
        return 	view('dashboard.category',['categories'=>$categorylist]);
    }



    public function actionCategory()
    {

        $categorylist = Category::all();
//dd($user);
        return 	view('dashboard.category',['categories'=>$categorylist]);
    }


    public function statusCategory(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $categorylist = Category::find($id);
                $categorylist->update(array('status' => '1'));
            }

            return redirect('dashboard/category')->with('success', 'Category Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $categorylist = Category::find($id);
                $categorylist->update(array('status' => '0'));
            }
            return redirect('dashboard/category')->with('success', 'Category Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Category::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('dashboard/category')->with('success', 'Category Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $categorylist = Category::find($id);
        $categorylist->update(array('status' => '1'));
        return redirect('dashboard/category')->with('success', 'Success! The Category is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $categorylist = Category::find($id);
        $categorylist->update(array('status' => '0'));
        return redirect('dashboard/category')->with('success', 'Success! The Category is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $categorylist = Category::findOrFail($id);
        $categorylist->delete();
        return redirect('dashboard/category')->with('success', 'Success! Category is deleted successfully.');
    }








    public function Add()
    {
        $banners = DB::table('banners')->get();
        $parents = Category::with('children')->where('parent_id','=',NULL)->get();
        return view('dashboard.add-edit-category',compact('parents','banners'));

    }

    public function AddCategory(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => 'required|max:255|unique:categories',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('dashboard/category/add/new')
                ->withErrors($validator)
                ->withInput();
        }


        $input = $request->all();
        $alias=str_slug($input['slug'],'-');
        $input['slug'] = $alias;
        $categorydata=Category::create($input);

        return redirect('dashboard/category')->with('success', 'Category Added Successfully');
    }

    public function viewEditCategory(Request $request , $id)
    {
        //dd($id);
        $banners = DB::table('banners')->get();
        $categories = Category::find($id);
        $parents = Category::with('children')->where('parent_id','=',NULL)->get();
        return 	view('dashboard.add-edit-category',compact('categories','parents','banners'));
    }

    public function editCategory(Request $request , $id)
    {
        //dd($request->all());

        $categorylist = Category::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('dashboard/category/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        $alias=str_slug($input['slug'],'-');
        $input['slug'] = $alias;
        $categorylist->update($input);
        return redirect('dashboard/category')->with('success', 'Category Update Successfully');
    }


}