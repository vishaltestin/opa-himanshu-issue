<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WsCategory extends Model
{
    protected $table = 'ws_categories';
    protected $guarded = ['id'];

    public function quizzes()
    {
        return $this->hasMany(WsQuiz::class, 'category_id');
    }
}