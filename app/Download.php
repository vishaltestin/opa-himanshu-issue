<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Download extends Model
{

    protected $fillable = [
        'user_id', 'type','title','topic_id','status', 'created_at', 'updated_at'
    ];
  

}
