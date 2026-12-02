<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Subscribe extends Model
{

    protected $fillable = [
        'name','email','mobile','status','created_at','updated_at'
    ];


}
