<?php
namespace App\Http\Controllers\Backend;
use App\Job;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Preform;
use Sentinel;
use App\User;
use Carbon\Carbon;
use Excel;
use App\PreformExport;
class PreformController extends Controller
{
    public function listPreform()
    {
        $preform = Preform::all();
        return 	view('dashboard.preform',['preform'=>$preform]);
    }



    public function destroy(Request $request,$id)
    {
        //dd($id);
        $list = Preform::findOrFail($id);
        $list->delete();
        return redirect('admin-dashboard/preform')->with('success', 'Success! Preform is deleted successfully.');
    }



    public function ExportToExcel(Request $request)
    {

        $s=$request->start_date;
        $e=$request->end_date;
      return Excel::download(new PreformExport($s,$e), 'Preform.xlsx');

    }






}
