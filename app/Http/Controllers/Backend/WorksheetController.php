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
use App\Worksheet;


class WorksheetController extends Controller
{

    public function listWorksheet()
    {
        $ln=\Session::get('language');

        $artlist = Worksheet::where('ln','=', $ln)->get();
        return 	view('dashboard.worksheet',['articles'=>$artlist]);
    }

    public function actionWorksheet()
    {
        $ln=\Session::get('language');
        $artlist = Worksheet::where('ln','=', $ln)->get();
//dd($user);
        return 	view('dashboard.worksheet',['articles'=>$artlist]);
    }


    public function statusWorksheet(Request $request)
    {
        //dd(count($request->chkid));
        //dd($request->action);

        if($request->action=="Active")
        {

            foreach ($request->chkid as $id)
            {
                $artlist = Worksheet::find($id);
                $artlist->update(array('status' => '1'));
            }

            return redirect('admin-dashboard/worksheet')->with('success', 'Worksheet Status Updated Successfully');
        }


        if($request->action=="Inactive")
        {
            foreach ($request->chkid as $id)
            {
                $artlist = Worksheet::find($id);
                $artlist->update(array('status' => '0'));
            }
            return redirect('admin-dashboard/worksheet')->with('success', 'Worksheet Status Updated Successfully');
        }

        if($request->action=="Delete")
        {
            $delete = Worksheet::whereIn('id', $request->chkid)->delete();
            //dd($dues);
            return redirect('admin-dashboard/worksheet')->with('success', 'Worksheet Delete Successfully');
        }



    }

    public function activate(Request $request,$id)
    {
        $artlist = Worksheet::find($id);
        $artlist->update(array('status' => '1'));
        return redirect('admin-dashboard/worksheet')->with('success', 'Success! The Worksheet is activated successfully.');
    }

    public function deactivate(Request $request,$id){
        $artlist = Worksheet::find($id);
        $artlist->update(array('status' => '0'));
        return redirect('admin-dashboard/worksheet')->with('success', 'Success! The Worksheet is deactivated successfully.');
    }

    public function destroy(Request $request,$id)
    {
        //dd($id);
        $artlist = Worksheet::findOrFail($id);
        $artlist->delete();
        return redirect('admin-dashboard/worksheet')->with('success', 'Success! Worksheet is deleted successfully.');
    }








    public function Add()
    {
        $ln=\Session::get('language');
        $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
        $tags = Tag::where('ln','=', $ln)->get();
        $lessons = Lesson::where('status','=',1)->get();
        return view('dashboard.add-edit-worksheet', compact('acategorys','tags','lessons'));

    }

    public function AddWorksheet(Request $request)
    {
        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'status' => 'required',
        ]);


        if($validator->fails())
        {
            return redirect('admin-dashboard/worksheet/add/new')
                ->withErrors($validator)
                ->withInput();
        }
$ln=\Session::get('language');

        $input = $request->all();  
        $input['ln'] = $ln;       
        $input['type'] = 'Worksheet';

          if($request->file!=''){
            $fpath = $request->file('file')->store('photos/shares/worksheet');
            $input['file'] = $fpath;
        }
        else{
            $input['file']='';
        }
        
        $menudata=Worksheet::create($input);

        return redirect('admin-dashboard/worksheet')->with('success', 'Worksheet Added Successfully');
    }

    public function viewEditWorksheet(Request $request , $id)
    {

        $ln=\Session::get('language');
        //dd($id);
        $articles = Worksheet::find($id);

       $acategorys = Menu::whereIn('id', [3,4])->where('ln','=', $ln)->get();
       $tags = Tag::where('ln','=', $ln)->get();
       $lessons = Lesson::where('status','=',1)->get();
        return 	view('dashboard.add-edit-worksheet',compact('acategorys','articles','tags','lessons'));
    }

    public function editWorksheet(Request $request , $id)
    {
        //dd($request->all());

        $artlist = Worksheet::find($id);

        $validator =Validator::make($request->all(), [
            'title' => 'required|string|max:255',           
            'status' => 'required',
        ]);

        if($validator->fails())
        {
            return redirect('admin-dashboard/add-edit-worksheet/'.$id)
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
            $fpath = $request->file('file')->store('photos/shares/worksheet');
            $input['file'] = $fpath;
        }

        $artlist->update($input);
        return redirect('admin-dashboard/worksheet')->with('success', 'Worksheet Update Successfully');
    }

     


}