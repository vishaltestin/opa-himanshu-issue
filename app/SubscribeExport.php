<?php

namespace App;
use App\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Sentinel;
use App\Register;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Subscribe;
use Maatwebsite\Excel\Concerns\Exportable;

class SubscribeExport implements FromCollection, WithHeadings, ShouldAutoSize
{
    /**
     *@return \Illuminate\Support\Collection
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



        return Subscribe::select( "subscribes.name", "subscribes.email", "subscribes.mobile","subscribes.created_at")
            ->whereBetween('subscribes.created_at', [$s, $e])->orderBy('subscribes.id', 'DESC')->get();
    }

    public function headings(): array
    {
        return ['Name','Email Id','Mobile','Date'];
    }
}