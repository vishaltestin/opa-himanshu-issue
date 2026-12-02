<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{

    protected $fillable = [
        'name', 'file', 'type','link','banner_formate','video','introtext','icon','ln','status','created_at','updated_at'
    ];


}
