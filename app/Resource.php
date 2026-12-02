<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Resource extends Model
{

    protected $fillable = [
        'title', 'alias', 'introtext','article_description','status','catid','ordering','img','img1','metatitle','metadescription','metakeyword','canonical_url','schema_tags','ln','file','url','dates','tags','grade','duration','sdg_goals','sub_title','video','created_at',
        'updated_at'
    ];



    public function parent()
    {
        return $this->belongsTo('App\Menu', 'parent_id');
    }

    public function children()
    {
        return $this->hasMany('App\Menu', 'parent_id');
    }
    public function childs() {

        return $this->hasMany('App\Menu','parent_id','id')->where('status','=','1')->orderBy('ordering','ASC') ;
    }

}
