<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WsLeaderboard extends Model
{
    protected $table = 'ws_leaderboards';
    protected $guarded = ['id'];

    public function user()
    {
        return $this->belongsTo(WsUser::class, 'user_id');
    }

    public function school()
    {
        return $this->belongsTo(School::class, 'school_id');
    }
    public function quiz()
    {
        return $this->belongsTo(WsQuiz::class, 'quiz_id');
    }
}