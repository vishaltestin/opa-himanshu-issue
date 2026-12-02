<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Preform extends Model
{

    protected $fillable = [
        'schoolName', 'eventName', 'eventStage', 'contactName', 'contactMobile', 'contactEmail', 'eventDate', 'eventDuration', 'participantsCount', 'electricityType', 'electricityUnits', 'generatorType', 'generatorLiters', 'dieselUsage', 'petrolUsage', 'cngUsage', 'publicTransportUsers', 'carpoolUsers', 'privateVehicleUsers', 'cycleWalkUsers', 'wasteSegregation', 'wasteComposting', 'landfillWaste', 'otherEfforts', 'status', 'created_at', 'updated_at'
    ];
  

}
