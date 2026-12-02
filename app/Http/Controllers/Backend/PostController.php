<?php

namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Tag;
use Sentinel;
use App\User;
use App\Post;
use App\Blogcategory;
use Illuminate\Support\Facades\Session;
class PostController extends Controller
{
    public function listPost()
    {
        $ln=\Session::get('language');
        $Postlist = Post::where('ln','=', $ln)->get();
        return view('dashboard.post', ['post' => $Postlist]);
    }


    public function actionPost()
    {
$ln=\Session::get('language');
        $Postlist = Post::where('ln','=', $ln)->get();
//dd($user);
        return view('dashboard.post', ['post' => $Postlist]);
    }


    public function statusPost(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if ($request->action == "Active") {

            foreach ($request->chkid as $id) {
                $Postlist = Post::find($id);
                $Postlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/post')->with('success', 'Post Status Updated Successfully');
        }


        if ($request->action == "Inactive") {
            foreach ($request->chkid as $id) {
                $Postlist = Post::find($id);
                $Postlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/post')->with('success', 'Post Status Updated Successfully');
        }

        if ($request->action == "Delete") {
            $delete = Post::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/post')->with('success', 'Post Delete Successfully');
        }


    }

    public function activate(Request $request, $id)
    {
        $Postlist = Post::find($id);
        $Postlist->update(array('status' => '1'));
        return redirect('admin-dashboard/post')->with('success', 'Success! The Post is activated successfully.');
    }

    public function deactivate(Request $request, $id)
    {
        $Postlist = Post::find($id);
        $Postlist->update(array('status' => '0'));
        return redirect('admin-dashboard/post')->with('success', 'Success! The Post is deactivated successfully.');
    }

    public function destroy(Request $request, $id)
    {
        //dd($id);
        $Postlist = Post::findOrFail($id);
        $Postlist->delete();
        return redirect('admin-dashboard/post')->with('success', 'Success! Post is deleted successfully.');
    }


    public function Add()
    {
        $ln=\Session::get('language');
        $taglist = Tag::where('ln','=', $ln)->get();
        $categorylist = Blogcategory::where('ln','=', $ln)->get();

       // return view('backend.add-edit-post');
        return 	view('dashboard.add-edit-post',['tags'=>$taglist],['category'=>$categorylist]);
    }

    public function AddPost(Request $request)
    {
        //dd($request->all());
        $user = Sentinel::getUser();
        //dd($user->id);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'slug' => 'required|max:255',
            'status' => 'required',
        ]);


        if ($validator->fails()) {
            return redirect('admin-dashboard/post/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();
        $alias = str_slug($input['slug'], '-');
        $input['slug'] = $alias;
        $input['user_id'] = $user->id;
        $input['ln'] = $ln;
        //dd($input);


        $Postdata = Post::create($input);


        $Postdata->categories()->attach($request->category);
        $Postdata->tags()->attach($request->tag);

        return redirect('admin-dashboard/post')->with('success', 'Post Added Successfully');
    }

    public function viewEditPost(Request $request, $id)
    {
        //dd($id);
        $ln=\Session::get('language');
        $post = Post::find($id);
        $tags = Tag::where('ln','=', $ln)->get();
        $category = Blogcategory::where('ln','=', $ln)->get();
        return view('dashboard.add-edit-post', compact('post','tags','category'));
    }

    public function editPost(Request $request, $id)
    {
        //dd($request->all());

        $Postlist = Post::find($id);

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if ($validator->fails()) {
            return redirect('admin-dashboard/post/edit/' . $id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        $Postlist->update($input);


        $Postlist->categories()->sync($request->category);
        $Postlist->tags()->sync($request->tag);


        return redirect('admin-dashboard/post')->with('success', 'Post Update Successfully');
    }


}
