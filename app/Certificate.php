<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Certificate extends Model
{

    protected $fillable = [
        'course_id', 'image','file','html', 'status','ln', 'created_at', 'updated_at'
    ];
  

}
