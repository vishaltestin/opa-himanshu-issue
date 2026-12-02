<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Gallerycategory extends Model
{

    protected $fillable = [
        'category_name', 'alias', 'parent_id','intro', 'img', 'status', 'created_at', 'updated_at'
    ];


    public function parent()
    {
        return $this->belongsTo('App\Gallerycategory', 'parent_id');
    }

    public function children()
    {
        return $this->hasMany('App\Gallerycategory', 'parent_id');
    }

    public function childs() {

        return $this->hasMany('App\Gallerycategory','parent_id','id')->where('status','=','1')->orderBy('category_name','ASC') ;
    }

    public function GalleryCategoryPName($parent_id)
    {
        //dd($id);
        $cname=Gallerycategory::where('id','=',$parent_id)->first();

        return $cname;
    }

}
