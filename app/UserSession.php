<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class UserSession extends Model
{

   protected $fillable = [
    'user_id', 'session_id', 'ip_address', 'started_at', 'ended_at','last_activity_at','country','city','created_at', 'updated_at'
   ];
  
public function user()
{
    return $this->belongsTo(User::class);
}


}
