<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class WsQuiz extends Model
{
    protected $table = 'ws_quizzes';
    protected $guarded = ['id'];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($quiz) {
            if (empty($quiz->slug)) {
                $quiz->slug = Str::slug($quiz->title) . '-' . substr(uniqid(), -6);
            }
        });
        static::updating(function ($quiz) {
            if ($quiz->isDirty('title')) {
                $quiz->slug = Str::slug($quiz->title) . '-' . substr(uniqid(), -6);
            }
        });
    }

    public function levels()
    {
        return $this->hasMany(WsLevel::class, 'quiz_id');
    }
    public function category()
    {
        return $this->belongsTo(WsCategory::class, 'category_id');
    }

    public function leaderboards()
    {
        return $this->hasMany(WsLeaderboard::class, 'quiz_id');
    }
}