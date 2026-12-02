<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Resource;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;
class ResourceController extends Controller
{

    public function listResource()
    {
        $ln=\Session::get('language');

        $artlist = Resource::where('ln','=', $ln)->get();
        return 	view('dashboard.resource',['articles'=>$artlist]);
    }

    public function actionResource()
    {
        $ln=\Session::get('language');
        $artlist = Resource::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.resource',['articles'=>$artlist]);
    }


    public function statusResource(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Resource::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/resource')->with('success', 'Resource Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Resource::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/resource')->with('success', 'Resource Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Resource::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/resource')->with('success', 'Resource Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Resource::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/resource')->with('success', 'Success! The Resource is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Resource::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/resource')->with('success', 'Success! The Resource is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Resource::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/resource')->with('success', 'Success! Resource is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
       $types = ['student','teacher','citizen'];

$acategorys = Menu::where('parent_id', 6)
    ->where('ln', $ln)
    ->where(function ($q) use ($types) {
        foreach ($types as $type) {
            $q->orWhereRaw("FIND_IN_SET(?, type)", [$type]);
        }
    })
    ->with('children')
    ->get();
        $tags = Tag::where('ln','=', $ln)->get();
        return view('dashboard.add-edit-resource', compact('acategorys','tags'));

    }

    public function AddResource(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/resource/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();
        $alias=str_slug($input['alias'],'-');

        $input['alias'] = $alias;
        $input['path'] = $alias;

        if($request->ordering==''){
            $input['ordering']='0';
        }
        $input['ln'] = $ln;

         if($request->file!=''){
            $fpath = $request->file('file')->store('photos/shares/pdf');
            $input['file'] = $fpath;
        }
        else{
            $input['file']='';
        }


        if($request->tag!='')
        {
            $input['tags'] = implode(',', $request->tag);
        }


        if($request->grade!='')
        {
            $input['grade'] = implode(',', $request->grade);
        }


        if($request->duration!='')
        {
            $input['duration'] = implode(',', $request->duration);
        }

        if($request->sdg_goals!='')
        {
            $input['sdg_goals'] = implode(',', $request->sdg_goals);
        }

        $menudata=Resource::create($input);

        return redirect('admin-dashboard/resource')->with('success', 'Resource Added Successfully');
    }

    public function viewEditResource(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Resource::find($id);


       $types = ['student','teacher','citizen'];

$acategorys = Menu::where('parent_id', 6)
    ->where('ln', $ln)
    ->where(function ($q) use ($types) {
        foreach ($types as $type) {
            $q->orWhereRaw("FIND_IN_SET(?, type)", [$type]);
        }
    })
    ->with('children')
    ->get();


$tags = Tag::where('ln','=', $ln)->get();
        return 	view('dashboard.add-edit-resource',compact('acategorys','articles','tags'));
    }

    public function editResource(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Resource::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-resource/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();

           if($request->file!=''){

            if($artlist->file!='') {
                $file_path = public_path() . '/' . $artlist->file;
                unlink($file_path);
            }

            $fpath = $request->file('file')->store('photos/shares/pdf');
            $input['file'] = $fpath;

        }


         if($request->tag!='')
        {
            $input['tags'] = implode(',', $request->tag);
        }

         if($request->grade!='')
        {
            $input['grade'] = implode(',', $request->grade);
        }


        if($request->duration!='')
        {
            $input['duration'] = implode(',', $request->duration);
        }

        if($request->sdg_goals!='')
        {
            $input['sdg_goals'] = implode(',', $request->sdg_goals);
        }
        
        $artlist->update($input);
        return redirect('admin-dashboard/resource')->with('success', 'Resource Update Successfully');
    }

     


}