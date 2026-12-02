<?php
namespace App\Http\Controllers\Backend;
use App\Job;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Postform;
use Sentinel;
use App\User;
use Carbon\Carbon;
use Excel;
use App\PostformExport;
class PostformController extends Controller
{
    public function listPostform()
    {
        $postform = Postform::all();
        return 	view('dashboard.postform',['postform'=>$postform]);
    }



    public function destroy(Request $request,$id)
    {
        //dd($id);
        $list = Postform::findOrFail($id);
        $list->delete();
        return redirect('admin-dashboard/postform')->with('success', 'Success! Postform is deleted successfully.');
    }



    public function ExportToExcel(Request $request)
    {

        $s=$request->start_date;
        $e=$request->end_date;
      return Excel::download(new PostformExport($s,$e), 'Postform.xlsx');

    }






}
