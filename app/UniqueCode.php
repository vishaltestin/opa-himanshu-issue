<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class UniqueCode extends Model
{
    protected $table = 'unique_codes';

    protected $fillable = ['code', 'description', 'status'];


    public function registrations()
    {
        return $this->hasMany(Register::class, 'code', 'code')
            ->where('unique_code', 'yes');
    }
}
