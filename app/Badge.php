<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Badge extends Model
{

    protected $fillable = [
        'course_id', 'image','file','ln', 'status', 'created_at', 'updated_at'
    ];
  

}
