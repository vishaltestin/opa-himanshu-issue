<?php
namespace App;
use Illuminate\Database\Eloquent\Model;
class Menu extends Model
{
    protected $fillable = [
        'menutype',
		'title',
		'alias',
		'path',
		'hint',
		'status',
		'parent_id',
		'article_id',
		'banner_id',
		'right_block',
		'left_block',
        'ordering',
        'footer_ordering',
        'imgdata',
        'url',
        'file',
        'ln',
        'type',
        'created_at',
        'updated_at'
    ];


    public function parent()
    {
        return $this->belongsTo('App\Menu', 'parent_id')->where('status','=','1')->orderBy('ordering','ASC');
    }

    public function children()
    {
        return $this->hasMany('App\Menu', 'parent_id')->where('status','=','1')->orderBy('ordering','ASC');
    }

    public function childs() {

        return $this->hasMany('App\Menu','parent_id','id')->where('status','=','1')->orderBy('ordering','ASC');
    }
}