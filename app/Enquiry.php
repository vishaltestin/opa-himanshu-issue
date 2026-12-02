<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{

    protected $fillable = [
       'name','email','mobile','enquiry_type','message','state' ,'status','created_at','updated_at'
    ];

}
