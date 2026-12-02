<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{

    protected $fillable = [
        'title','subtitle', 'alias', 'introtext','article_description','status','show_on_event_page','category','ordering','img','img1','metatitle','metadescription','metakeyword','location','from_date','to_date','timing','validity','register_url','url','created_at',
        'updated_at'
    ];


    public function images() {
        return $this->hasMany('App\Image','category_id','id')->where('type','=','Event');
    }



}
