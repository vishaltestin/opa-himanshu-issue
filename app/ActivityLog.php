<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class ActivityLog extends Model
{

   protected $fillable = [
    'user_id', 'session_id', 'ip_address', 'country', 'city', 'region', 'timezone', 'user_agent', 'url', 'method', 'referrer', 'device', 'browser', 'platform', 'response_time', 'created_at', 'updated_at'
   ];
  

}
