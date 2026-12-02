<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Lesson;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;
class LessonController extends Controller
{

    public function listLesson()
    {
        $ln=\Session::get('language');

        $artlist = Lesson::where('ln','=', $ln)->get();
        return 	view('dashboard.lesson',['articles'=>$artlist]);
    }

    public function actionLesson()
    {
        $ln=\Session::get('language');
        $artlist = Lesson::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.lesson',['articles'=>$artlist]);
    }


    public function statusLesson(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Lesson::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/lesson')->with('success', 'Lesson Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Lesson::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/lesson')->with('success', 'Lesson Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Lesson::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/lesson')->with('success', 'Lesson Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Lesson::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/lesson')->with('success', 'Success! The Lesson is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Lesson::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/lesson')->with('success', 'Success! The Lesson is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Lesson::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/lesson')->with('success', 'Success! Lesson is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
        $tags = Tag::where('ln','=', $ln)->get();
        return view('dashboard.add-edit-lesson', compact('acategorys','tags'));

    }

    public function AddLesson(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/lesson/add/new')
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

        $menudata=Lesson::create($input);

        return redirect('admin-dashboard/lesson')->with('success', 'Lesson Added Successfully');
    }

    public function viewEditLesson(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Lesson::find($id);

       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
$tags = Tag::where('ln','=', $ln)->get();
        return 	view('dashboard.add-edit-lesson',compact('acategorys','articles','tags'));
    }

    public function editLesson(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Lesson::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'alias' => 'required',
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-lesson/'.$id)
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
        
        $artlist->update($input);
        return redirect('admin-dashboard/lesson')->with('success', 'Lesson Update Successfully');
    }

     


}