<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{

    protected $fillable = [
       'catid','lesson_id', 'question', 'question_img', 'did_you_know', 'option_A', 'option_B', 'option_C', 'option_D', 'option_A_img', 'option_B_img', 'option_C_img', 'option_D_img', 'answer', 'status','ln','created_at','updated_at'
    ];
  

}
