<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Resourcebookmark extends Model
{

    protected $fillable = [
       'user_id','resource_id','first_alias', 'second_alias', 'third_alias', 'status','created_at','updated_at'
    ];
  

}
