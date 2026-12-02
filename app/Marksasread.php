<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Marksasread extends Model
{

    protected $fillable = [
        'user_id','lesson_id', 'topic_id','read','total_time', 'status', 'created_at', 'updated_at'
    ];
  

}
