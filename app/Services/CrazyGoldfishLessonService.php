<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class CrazyGoldfishLessonService
{
    public function fetchFinalLessonPlan(string $lessonId, string $token): array
    {
        $baseUrl = rtrim(
            config('services.crazygoldfish.base_url'),
            '/'
        );

        $response = Http::withHeaders([
                'Authorization' => "Bearer {$token}", // ✅ correct format
                'X-Auth-Token'  => $token,             // ✅ temp fallback
            ])
            ->timeout(30)
            ->get(
                "{$baseUrl}/lesson-plan/v1/instructional-framework-builder/{$lessonId}"
            );

        if (!$response->successful()) {
            abort(
                $response->status(),
                $response->json('message')
                    ?? 'Lesson plan not found in CrazyGoldfish'
            );
        }

        return $response->json('data');
    }
}