<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Partner extends Model
{

    protected $fillable = [
        'name','intro', 'img', 'status', 'created_at', 'updated_at'
    ];
   

}
