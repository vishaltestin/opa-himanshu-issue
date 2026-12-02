<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Otp extends Model
{

    protected $fillable = [
        'email', 'mobile', 'otp','status','last_sent_at','created_at','updated_at'
    ];


}
