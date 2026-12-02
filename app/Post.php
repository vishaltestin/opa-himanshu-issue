<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{


    protected $fillable = [
        'user_id', 'title', 'slug','postdate','image','image1','banner_img','short','body','view_count','ln','status','metatitle','metadescription','metakeyword','canonical_url','schema_tags','created_at',
        'updated_at'
    ];


    public function categories()
    {
        return $this->belongsToMany('App\Blogcategory')->withTimestamps();
    }
    public function tags()
    {
        return $this->belongsToMany('App\Tag')->withTimestamps();
    }

    public function comments()
    {
        return $this->hasMany('App\Comment');
    }


}
