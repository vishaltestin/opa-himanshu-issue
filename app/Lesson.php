<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{

    protected $fillable = [
        'title', 'alias', 'introtext','article_description','status','catid','ordering','img','img1','metatitle','metadescription','metakeyword','canonical_url','schema_tags','ln','file','url','dates','tags','sub_title','video','created_at',
        'updated_at'
    ];
  
public function quizzes()
{
    return $this->hasMany(Quiz::class, 'lesson_id', 'id');
}


}
