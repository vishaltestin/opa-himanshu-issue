<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Enroll extends Model
{

    protected $fillable = [
        'user_id', 'course_id', 'status', 'created_at', 'updated_at'
    ];
  

}
