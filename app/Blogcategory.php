<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Blogcategory extends Model
{

    protected $fillable = [
        'name', 'slug', 'image','short','longdesc','ln','status','ordering','metatitle','metadescription','metakeyword','canonical_url','schema_tags','created_at',
        'updated_at'
    ];


    public function posts()
    {
        return $this->belongsToMany('App\Post')->where('status','=','1')->orderBy('postdate', 'DESC')->withTimestamps();
    }



}
