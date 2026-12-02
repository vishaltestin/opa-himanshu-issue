<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WsLevel extends Model
{
    protected $table = 'ws_levels';
    protected $guarded = ['id'];
    protected $casts = [
        'release_date' => 'datetime',
    ];

    public function quiz()
    {
        return $this->belongsTo(WsQuiz::class, 'quiz_id');
    }

    public function questions()
    {
        return $this->hasMany(WsQuestion::class, 'level_id');
    }
}