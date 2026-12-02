<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{

    protected $fillable = [
        'test_title', 'test_longdesc', 'test_thumb','test_position','designation','ln','type','category','status','created_at','updated_at'
    ];


}
