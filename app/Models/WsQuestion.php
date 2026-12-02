<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WsQuestion extends Model
{
    protected $table = 'ws_questions';
    protected $guarded = ['id'];

    public function level()
    {
        return $this->belongsTo(WsLevel::class, 'level_id');
    }

    public function options()
    {
        return $this->hasMany(WsOption::class, 'question_id');
    }
}