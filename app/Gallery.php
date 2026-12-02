<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{

    protected $fillable = [
        'category', 'title','alias', 'intro', 'img', 'img1', 'ordered', 'status', 'created_at', 'updated_at'
    ];

    public function images() {
        return $this->hasMany('App\Image','category_id','id')->where('type','=','Gallery');
    }

    public function galcategory($id) {
        //dd($id);
        $category=Gallerycategory::where('id','=',$id)->first();
        return $category;
    }

}
