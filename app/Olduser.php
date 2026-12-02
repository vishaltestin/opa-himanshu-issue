<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Olduser extends Model
{

    protected $fillable = [
        'display_name', 'user_nicename', 'user_login','user_email','digt_countrycode','phone_number','first_name','last_name','age','iam','Grad','State', 'created_at', 'updated_at'
    ];
  

}
