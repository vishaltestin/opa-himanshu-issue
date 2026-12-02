<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WsOption extends Model
{
    protected $table = 'ws_options';
    protected $guarded = ['id'];

    protected $casts = [
        'is_correct' => 'boolean',
    ];

    public function question()
    {
        return $this->belongsTo(WsQuestion::class, 'question_id');
    }
}