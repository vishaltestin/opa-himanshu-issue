<?php

namespace App;

use App\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Sentinel;
use App\Enquiry;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\Exportable;

class EnquiryExport implements FromCollection, WithHeadings, ShouldAutoSize
{
     /**
     * @return \Illuminate\Support\Collection
     */

    protected $s;
    protected $e;

    public function __construct($s,$e)
    {
        $this->s = $s;
        $this->e = $e;
    }


    public function collection()
    {

        $s  = $this->s;
        $e  = $this->e;
        //dd($s,$e);

        //return Register::all();
        return Enquiry::select("id",'name','email','mobile','enquiry_type','state','message' ,'created_at')->whereBetween('created_at', [$s, $e])->orderBy('id', 'DESC')->get();

    }

    public function headings(): array
    {

        return ['#','Name','Email ID','Mobile','Enquiry Type','State','Message','Date'];

    }

}
