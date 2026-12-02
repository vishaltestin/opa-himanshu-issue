<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class School extends Model
{
    protected $table = 'ws_schools'; 
    protected $guarded = ['id'];
    
    protected $casts = [
        'school_expected_students' => 'integer',
    ];

    public function users(): HasMany {
        return $this->hasMany(WsUser::class, 'school_id');
    }

    public function students(): HasMany {
        return $this->hasMany(WsUser::class, 'school_id')->where('role', 'student');
    }

    public function teachers(): HasMany {
        return $this->hasMany(WsUser::class, 'school_id')->where('role', 'teacher');
    }
    public function category() 
    {
        return $this->belongsTo(WsCategory::class, 'category_id');
    }
}