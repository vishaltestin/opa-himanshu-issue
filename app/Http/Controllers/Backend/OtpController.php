<?php
namespace App\Http\Controllers\Backend;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Sentinel;
use App\User;
use App\Otp;
use App\Register;
use App\Payment;
use Barryvdh\DomPDF\Facade as PDF;

use Yajra\Datatables\Datatables;


class OtpController extends Controller
{

    public function listotp()
    {
        $list = Otp::select("otps.*","registers.*")
            ->join("registers", "registers.email", "=", "otps.email")
            ->orderBy('otps.id', 'DESC')->get();

        return 	view('dashboard.otp',['otps'=>$list]);
    }


}
