<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;
use App\Lesson;
use App\Lessonplan;



class LessonplanController extends Controller
{

    public function listLessonplan()
    {
        $ln=\Session::get('language');

        $artlist = Lessonplan::where('ln','=', $ln)->get();
        return 	view('dashboard.lessonplan',['articles'=>$artlist]);
    }

    public function actionLessonplan()
    {
        $ln=\Session::get('language');
        $artlist = Lessonplan::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.lessonplan',['articles'=>$artlist]);
    }


    public function statusLessonplan(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Lessonplan::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/lessonplan')->with('success', 'Lessonplan Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Lessonplan::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/lessonplan')->with('success', 'Lessonplan Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Lessonplan::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/lessonplan')->with('success', 'Lessonplan Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Lessonplan::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/lessonplan')->with('success', 'Success! The Lessonplan is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Lessonplan::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/lessonplan')->with('success', 'Success! The Lessonplan is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Lessonplan::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/lessonplan')->with('success', 'Success! Lessonplan is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
        $tags = Tag::where('ln','=', $ln)->get();
        $lessons = Lesson::where('status','=',1)->get();
        return view('dashboard.add-edit-lessonplan', compact('acategorys','tags','lessons'));

    }

    public function AddLessonplan(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/lessonplan/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();  
        $input['ln'] = $ln;    
        
        $input['type'] = 'LessonPlan';

         if($request->file!=''){
            $fpath = $request->file('file')->store('photos/shares/lessonplan');
            $input['file'] = $fpath;
        }
        else{
            $input['file']='';
        }

        $menudata=Lessonplan::create($input);

        return redirect('admin-dashboard/lessonplan')->with('success', 'Lessonplan Added Successfully');
    }

    public function viewEditLessonplan(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Lessonplan::find($id);

       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
       $tags = Tag::where('ln','=', $ln)->get();
       $lessons = Lesson::where('status','=',1)->get();
        return 	view('dashboard.add-edit-lessonplan',compact('acategorys','articles','tags','lessons'));
    }

    public function editLessonplan(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Lessonplan::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',           
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-lessonplan/'.$id)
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
            $fpath = $request->file('file')->store('photos/shares/lessonplan');
            $input['file'] = $fpath;
        }
        
        $artlist->update($input);
        return redirect('admin-dashboard/lessonplan')->with('success', 'Lessonplan Update Successfully');
    }

     


}