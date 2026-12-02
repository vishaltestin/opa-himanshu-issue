<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Tag;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
class TagController extends Controller
{
    public function listTag()
    {
        $ln=\Session::get('language');
        $Taglist = Tag::where('ln','=', $ln)->get();
        return 	view('dashboard.tag',['tag'=>$Taglist]);
    }



    public function actionTag()
    {
$ln=\Session::get('language');
        $Taglist = Tag::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.tag',['tag'=>$Taglist]);
    }


    public function statusTag(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $Taglist = Tag::find($id);
                $Taglist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/tag')->with('success', 'Tag Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $Taglist = Tag::find($id);
                $Taglist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/tag')->with('success', 'Tag Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Tag::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/tag')->with('success', 'Tag Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $Taglist = Tag::find($id);
        $Taglist->update(array('status' => '1'));
        return redirect('admin-dashboard/tag')->with('success', 'Success! The Tag is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $Taglist = Tag::find($id);
        $Taglist->update(array('status' => '0'));
        return redirect('admin-dashboard/tag')->with('success', 'Success! The Tag is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $Taglist = Tag::findOrFail($id);
        $Taglist->delete();
        return redirect('admin-dashboard/tag')->with('success', 'Success! Tag is deleted successfully.');
    }








    public function Add()
    {

        return view('dashboard.add-edit-tag');

    }

    public function AddTag(Request $request)
    {

        // dd($request->all());
        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'slug' => 'required|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/tag/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();
        $alias=str_slug($input['slug'],'-');
        $input['slug'] = $alias;
$input['ln'] = $ln;
        //dd($input);
        $Tagdata=Tag::create($input);

        return redirect('admin-dashboard/tag')->with('success', 'Tag Added Successfully');
    }

    public function viewEditTag(Request $request , $id)
    {
        //dd($id);
        $tag = Tag::find($id);

        return 	view('dashboard.add-edit-tag',compact('tag'));
    }

    public function editTag(Request $request , $id)
    {
        //dd($request->all());

        $Taglist = Tag::find($id);

        $validator =Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/tag/edit/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        $Taglist->update($input);
        return redirect('admin-dashboard/tag')->with('success', 'Tag Update Successfully');
    }


}