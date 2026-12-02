<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WsLevelProgress extends Model
{
    protected $table = 'ws_level_progress';
    public $timestamps = false;
    
    protected $guarded = ['id'];

    protected $casts = [
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];
    
    public function user()
    {
        return $this->belongsTo(WsUser::class, 'user_id');
    }

    public function level()
    {
        return $this->belongsTo(WsLevel::class, 'level_id');
    }
}