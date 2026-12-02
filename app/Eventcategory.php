<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Eventcategory extends Model
{

    protected $fillable = [
        'category_name', 'alias', 'parent_id','intro', 'img', 'status', 'created_at', 'updated_at'
    ];


    public function parent()
    {
        return $this->belongsTo('App\Eventcategory', 'parent_id');
    }

    public function children()
    {
        return $this->hasMany('App\Eventcategory', 'parent_id');
    }

    public function childs() {

        return $this->hasMany('App\Eventcategory','parent_id','id')->where('status','=','1')->orderBy('category_name','ASC') ;
    }

    public function EventCategoryPName($parent_id)
    {
        //dd($id);
        $cname=Eventcategory::where('id','=',$parent_id)->first();

        return $cname;
    }

}
