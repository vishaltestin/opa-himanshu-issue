<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Language extends Model
{

    protected $fillable = [
        'name','code','icon','status','created_at','updated_at'
    ];

  
}
