<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Topic extends Model
{

    protected $fillable = [
        'title', 'alias', 'introtext','article_description','status','catid','lesson_id','ordering','img','img1','metatitle','metadescription','metakeyword','canonical_url','schema_tags','ln','file','url','dates','tags','sub_title','video','assignments','auto_approved','created_at',
        'updated_at'
    ];
  


    public function menu()
   {
    return $this->belongsTo(Menu::class, 'catid');
   }


}
