<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Assignment extends Model
{

    protected $fillable = [
        'user_id', 'topic_id','assignment_file', 'status', 'created_at', 'updated_at'
    ];
  

}
