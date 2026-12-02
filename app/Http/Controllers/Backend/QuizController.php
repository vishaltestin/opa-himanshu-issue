<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Content;
use App\Quiz;
use App\Menu;
use Sentinel;
use App\User;
use Illuminate\Support\Facades\Session;
use App\Tag;
use App\Lesson;
class QuizController extends Controller
{

    public function listQuiz()
    {
        $ln=\Session::get('language');

        $artlist = Quiz::where('ln','=', $ln)->get();
        return 	view('dashboard.quiz',['articles'=>$artlist]);
    }

    public function actionQuiz()
    {
        $ln=\Session::get('language');
        $artlist = Quiz::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.quiz',['articles'=>$artlist]);
    }


    public function statusQuiz(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Quiz::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/quiz')->with('success', 'Quiz Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Quiz::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/quiz')->with('success', 'Quiz Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Quiz::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/quiz')->with('success', 'Quiz Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Quiz::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/quiz')->with('success', 'Success! The Quiz is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Quiz::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/quiz')->with('success', 'Success! The Quiz is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Quiz::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/quiz')->with('success', 'Success! Quiz is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
        $tags = Tag::where('ln','=', $ln)->get();
        $lessons = Lesson::where('status','=',1)->get();
        return view('dashboard.add-edit-quiz', compact('acategorys','tags','lessons'));

    }

    public function AddQuiz(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'question' => 'required|string',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/quiz/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();  
        $input['ln'] = $ln;       

        $menudata=Quiz::create($input);

        return redirect('admin-dashboard/quiz')->with('success', 'Quiz Added Successfully');
    }

    public function viewEditQuiz(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Quiz::find($id);

       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
       $tags = Tag::where('ln','=', $ln)->get();
       $lessons = Lesson::where('status','=',1)->get();
        return 	view('dashboard.add-edit-quiz',compact('acategorys','articles','tags','lessons'));
    }

    public function editQuiz(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Quiz::find($id);

        $validator =Validator::make($request->all(), [
            'question' => 'required|string',           
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-quiz/'.$id)
                ->withErrors($validator)
                ->withInput();
        }
        //update post data

        $input = $request->all();
        
        $artlist->update($input);
        return redirect('admin-dashboard/quiz')->with('success', 'Quiz Update Successfully');
    }

     


}