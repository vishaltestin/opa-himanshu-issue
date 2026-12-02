<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Topic;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;
use App\Lesson;
class TopicController extends Controller
{

    public function listTopic()
    {
        $ln=\Session::get('language');

        $artlist = Topic::where('ln','=', $ln)->get();
        return 	view('dashboard.topic',['articles'=>$artlist]);
    }

    public function actionTopic()
    {
        $ln=\Session::get('language');
        $artlist = Topic::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.topic',['articles'=>$artlist]);
    }


    public function statusTopic(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Topic::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/topic')->with('success', 'Topic Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Topic::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/topic')->with('success', 'Topic Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Topic::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/topic')->with('success', 'Topic Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Topic::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/topic')->with('success', 'Success! The Topic is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Topic::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/topic')->with('success', 'Success! The Topic is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Topic::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/topic')->with('success', 'Success! Topic is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
        $tags = Tag::where('ln','=', $ln)->get();
        $lessons = Lesson::where('status','=',1)->get();
        return view('dashboard.add-edit-topic', compact('acategorys','tags','lessons'));

    }

    public function AddTopic(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/topic/add/new')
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

        $menudata=Topic::create($input);

        return redirect('admin-dashboard/topic')->with('success', 'Topic Added Successfully');
    }

    public function viewEditTopic(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Topic::find($id);

         $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
         $tags = Tag::where('ln','=', $ln)->get();
         $lessons = Lesson::where('status','=',1)->get();
        return 	view('dashboard.add-edit-topic',compact('acategorys','articles','tags','lessons'));
    }

    public function editTopic(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Topic::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-topic/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();

           if($request->file!=''){

           /* if($artlist->file!='') {
                $file_path = public_path() . '/' . $artlist->file;
                unlink($file_path);
            }*/

            $fpath = $request->file('file')->store('photos/shares/pdf');
            $input['file'] = $fpath;

        }


         if($request->tag!='')
        {
            $input['tags'] = implode(',', $request->tag);
        }
        
        $artlist->update($input);
        return redirect('admin-dashboard/topic')->with('success', 'Topic Update Successfully');
    }



    
}