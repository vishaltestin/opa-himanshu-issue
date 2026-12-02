<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Score extends Model
{

    protected $fillable = [
       'user_id','score_type','score','status','created_at','updated_at'
    ];
  

}
