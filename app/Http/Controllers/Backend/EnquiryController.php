<?php
namespace App\Http\Controllers\Backend;
use App\Job;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Enquiry;
use Sentinel;
use App\User;
use Carbon\Carbon;
use Excel;
use App\EnquiryExport;
class EnquiryController extends Controller
{
    public function listEnquiry()
    {
        $enquiry = Enquiry::all();
        return 	view('dashboard.enquiry',['enquiry'=>$enquiry]);
    }



    public function destroy(Request $request,$id)
    {
        //dd($id);
        $list = Enquiry::findOrFail($id);
        $list->delete();
        return redirect('admin-dashboard/enquiry')->with('success', 'Success! Enquiry is deleted successfully.');
    }



    public function ExportToExcel(Request $request)
    {

        $s=$request->start_date;
        $e=$request->end_date;
      return Excel::download(new EnquiryExport($s,$e), 'Enquiry.xlsx');

    }





}
