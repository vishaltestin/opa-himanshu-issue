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
use App\Assignment;

class AssignmentController extends Controller
{

    public function listAssignment()
    {
        

        $artlist = Assignment::query()
    ->join('topics', 'assignments.topic_id', '=', 'topics.id')
    ->join('lessons', 'topics.lesson_id', '=', 'lessons.id')
    ->join('menus', 'topics.catid', '=', 'menus.id')
    ->select(
        'assignments.*',
        'topics.title as topic_title',
        'lessons.title as lesson_title',
        'menus.title as menu_title'
    )
    ->get();

        return 	view('dashboard.assignment',['articles'=>$artlist]);
    }

    public function actionAssignment()
    {
       
        $artlist = Assignment::query()
    ->join('topics', 'assignments.topic_id', '=', 'topics.id')
    ->join('lessons', 'topics.lesson_id', '=', 'lessons.id')
    ->join('menus', 'topics.catid', '=', 'menus.id')
    ->select(
        'assignments.*',
        'topics.title as topic_title',
        'lessons.title as lesson_title',
        'menus.title as menu_title'
    )
    ->get();
//dd($user);
        return 	view('dashboard.assignment',['articles'=>$artlist]);
    }


    public function statusAssignment(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Assignment::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/assignment')->with('success', 'Assignment Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Assignment::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/assignment')->with('success', 'Assignment Status Updated Successfully');
        }


     if($request->action=="Reject")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Assignment::find($id);
                $artlist->update(array('status' => '2'));
            }
            return redirect('admin-dashboard/assignment')->with('success', 'Assignment Status Updated Successfully');
        }











        if($request->action=="Delete")
        {
            $delete = Assignment::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/assignment')->with('success', 'Assignment Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Assignment::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/assignment')->with('success', 'Success! The Assignment is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Assignment::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/assignment')->with('success', 'Success! The Assignment is deactivated successfully.');
    }



        public function Reject(Request $request,$id){
        $artlist = Assignment::find($id);
        $artlist->update(array('status' => '2'));
        return redirect('admin-dashboard/assignment')->with('success', 'Success! The Assignment is rejected successfully.');
    }


    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Assignment::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/assignment')->with('success', 'Success! Assignment is deleted successfully.');
    }



    
}