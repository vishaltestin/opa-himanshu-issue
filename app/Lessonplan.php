<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Lessonplan extends Model
{

    protected $fillable = [
        'title','sub_title', 'introtext','article_description','status','ordering','image','file','class','duration_time','tags','subject','topic','goal','type','user_id','ln','created_at','updated_at'
    ];

}
