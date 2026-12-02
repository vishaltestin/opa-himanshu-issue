<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Register extends Model
{

    protected $fillable = [
        'user_id',
        'social_id',
        'avatar',
        'email',
        'country_code',
        'mobile',
        'first_name',
        'last_name',
        'Address',
        'City',
        'State',
        'Country',
        'PinCode',
        'Landmark',
        'Gender',
        'age',
        'grade',
        'school_name',
        'unique_code',
        'code',
        'bio',
        'occupation',
        'term',
        'v_email',
        'status',
        'created_at',
        'updated_at'
    ];




    public function getCompletionPercentageAttribute(): float
    {
        $totalFields = 8; // Total number of relevant fields you are counting
        $filledFields = 0;

        // List of fields to check for completion
        $fieldsToCheck = [
            'user_id',
            'email',
            'country_code',
            'mobile',
            'first_name',
            'avatar',
            // 'State',
            // 'Gender',
            // 'age',
            // 'grade',
            // 'school_name',
            'unique_code',
            'code',
            // 'bio'
        ];

        foreach ($fieldsToCheck as $field) {
            // Use a check for non-empty or non-null values
            if (!empty($this->{$field})) {
                $filledFields++;
            }
        }

        // Calculate percentage: (filled fields / total fields) * 100
        if ($totalFields > 0) {
            return round(($filledFields / $totalFields) * 100, 2);
        }

        return 0.0;
    }


    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function trackingCode()
    {
        return $this->belongsTo(UniqueCode::class, 'code', 'code');
    }
}
