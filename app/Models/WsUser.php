<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class WsUser extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'ws_users';

    protected $fillable = [
        'name', 'email', 'password', 'role', 'school_id', 'phone_number', 'grade'
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function school(): BelongsTo
    {
        return $this->belongsTo(School::class, 'school_id');
    }
    public function leaderboard(): HasOne
    {
        return $this->hasOne(WsLeaderboard::class, 'user_id');
    }
    public function leaderboards()
    {
        return $this->hasMany(WsLeaderboard::class, 'user_id');
    }
}