<?php

namespace App\Http\Controllers;

use App\Services\CrazyGoldfishLessonService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class LessonPlanPdfController extends Controller

{
    
    public function download(
        Request $request,
        string $id,
        CrazyGoldfishLessonService $service
    ) {
        
        // 1️⃣ Get token from URL (fallback to session if needed)
        $token = $request->query('token') ?? session('token');

        if (!$token) {
            abort(401, 'Authentication token missing');
        }

        // 2️⃣ Fetch lesson using token
        $lesson = $service->fetchFinalLessonPlan($id, $token);

        // 3️⃣ Generate PDF
        return Pdf::loadView('pdf.lesson-plan', [
                'lesson' => $lesson,
            ])
            ->setPaper('A4', 'portrait')
            ->stream("lesson-plan-{$id}.pdf");
    }
}
