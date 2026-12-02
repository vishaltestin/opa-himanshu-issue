<?php

namespace App;

use App\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Sentinel;
use App\Postform;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\Exportable;

class PostformExport implements FromCollection, WithHeadings, ShouldAutoSize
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
        return Postform::select("id",'schoolName', 'eventName', 'eventStage', 'contactName', 'contactMobile', 'contactEmail', 'eventDate', 'eventDuration', 'participantsCount', 'electricityType', 'electricityUnits', 'generatorType', 'generatorLiters', 'dieselUsage', 'petrolUsage', 'cngUsage', 'publicTransportUsers', 'carpoolUsers', 'privateVehicleUsers', 'cycleWalkUsers', 'wasteSegregation', 'wasteComposting', 'landfillWaste', 'otherEfforts', 'created_at')->whereBetween('created_at', [$s, $e])->orderBy('id', 'DESC')->get();

    }

    public function headings(): array
    {

        return ['#','schoolName', 'eventName', 'eventStage', 'contactName', 'contactMobile', 'contactEmail', 'eventDate', 'eventDuration', 'participantsCount', 'electricityType', 'electricityUnits', 'generatorType', 'generatorLiters', 'dieselUsage', 'petrolUsage', 'cngUsage', 'publicTransportUsers', 'carpoolUsers', 'privateVehicleUsers', 'cycleWalkUsers', 'wasteSegregation', 'wasteComposting', 'landfillWaste', 'otherEfforts', 'Date'];

    }

}
