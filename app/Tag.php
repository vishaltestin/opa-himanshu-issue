<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Tag extends Model
{

    protected $fillable = [
        'name','slug','ln','status','created_at','updated_at'
    ];

    public function posts()
    {
        return $this->belongsToMany('App\Post')->where('status','=','1')->orderBy('postdate', 'DESC')->withTimestamps();
    }
}
