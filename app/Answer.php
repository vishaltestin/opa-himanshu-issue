<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Answer extends Model
{

    protected $fillable = [
        'user_id', 'course_id','lesson_id', 'question_id', 'ans', 'point', 'totaltime','status', 'created_at', 'updated_at'
    ];
  

}
