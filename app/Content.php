<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Content extends Model
{

    protected $fillable = [
        'title','sub_title', 'alias', 'introtext','introtext1','article_description','status','catid','ordering','img','img1','metatitle','metadescription','metakeyword','canonical_url','schema_tags','ln','video','top_content','right_content','tags','grade','duration','sdg_goals','created_at',
        'updated_at'
    ];

}
