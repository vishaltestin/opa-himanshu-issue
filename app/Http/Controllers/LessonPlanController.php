<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use App\Services\LessonPlanService;
use Illuminate\Support\Facades\Session;
use App\Services\CrazyGoldfishLessonService;

class LessonPlanController extends Controller
{
    private $baseUrl;

    private $authUrl;

    public function __construct()
    {
        $this->baseUrl = env('CG_API_BASE_URL');
        $this->authUrl = env('AUTH_URL');
    }

    // --------------------
    // Test route
    // --------------------
    public function test(Request $request)
    {
        //$username = env('CG_USERNAME');
        //$password = env('CG_PASSWORD');
        echo Session::get('token');

        /* $request->header('Authorization',"Bearer ".$token);

            return response()->json([
                "test"=> $token,
                'message' => 'CrazyGoldfish Lesson Plan Laravel backend is running',
                'headers' => $request->headers->all()
            ]);*/
    }

    // --------------------
    // Auth login
    // --------------------
    public function login()
    {
        try {
            $username = env('CG_USERNAME');
            $password = env('CG_PASSWORD');

            $response = Http::asForm()
                ->post(
                    $this->authUrl,
                    [
                        'username' => $username,
                        'password' => $password,
                        'grant_type' => 'password',
                    ],
                );

            $token = $response->json('access_token');
            \Session::put('token', $token);
            $tokenGet = Session::get('token');

            if (! $tokenGet) {
                return response()->json(['error' => 'Token not received'], 401);
            }

            return response()->json(['token' => $tokenGet])->header('token', $tokenGet);

            /*
                        return response()->json(['token' => $tokenGet])
                        ->header('token', $tokenGet)
                        ->header('Pragma', 'no-cache')
                        ->header('Expires', '0');*/
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // --------------------
    // Metadata endpoints
    // --------------------
    public function getBoards(Request $request)
    {
        try {
            //$token = $request->bearerToken();
            $token = Session::get('token');

            $response = Http::withToken($token)
                ->get("{$this->baseUrl}/metadata/v1/board");

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function getGrades($boardId, Request $request)
    {
        try {
            //$token = $request->bearerToken();
            $token = Session::get('token');

            $response = Http::withToken($token)
                ->get("{$this->baseUrl}/metadata/v1/board/{$boardId}/grades");

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function getSubjects($boardId, $gradeId, Request $request)
    {
        try {
            //$token = $request->bearerToken();
            $token = Session::get('token');

            $response = Http::withToken($token)
                ->get(
                    "{$this->baseUrl}/metadata/v1/board/{$boardId}/grades/{$gradeId}/subjects",
                );

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // --------------------
    // Lesson Plan endpoints
    // --------------------
    public function saveMetadata(Request $request)
    {
        try {
            // $token = $request->bearerToken();
            $token = Session::get('token');




 $validator = Validator::make($request->all(), [
                    'board' => 'required|string', 
                    'grade' => 'required|string',                    
                    'topic' => 'required|string',
                    'subject' => 'required|string',
                    'duration' => 'required|string'
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }



            $payload = [
                "board" => $request->board,
                "grade" => $request->grade,
                "subject" => $request->subject,
                "topic" => $request->topic,
                "duration_minutes" => $request->duration,
                "teachingMethods" => json_decode($request->teachingMethods) ?? [],
            ];

            $response = Http::withToken($token)
                ->asMultipart()
                ->post("{$this->baseUrl}/lesson-plan/v1/metadata", $payload);

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // public function saveMetadata(Request $request, LessonPlanService $service)
    // {
    //     try {
    //         $token = $request->bearerToken();
    //         // Step 1: Call the first API to save metadata
    //         $payload1 = [
    //             "board" => $request->board,
    //             "grade" => $request->grade,
    //             "subject" => $request->subject,
    //             "topic" => $request->topic,
    //             "duration_minutes" => $request->duration,
    //             "teachingMethods" => json_decode($request->teachingMethods) ?? []
    //         ];
    //         $response1 = Http::withToken($token)
    //             ->asMultipart()
    //             ->post("$this->baseUrl/lesson-plan/v1/metadata", $payload1);
    //         $response1Data = $response1->json();
    //         $metadataId = $response1Data['detail'][0]['id'] ?? null;
    //         if (!$metadataId) {
    //             throw new \Exception("No metadata ID returned from first API.");
    //         }
    //         // Wait 10 seconds
    //         sleep(10);
    //         // Step 2: Finalize metadata
    //         $generatedMetadata = $service->generateMetadata($request->all());
    //         $response2 = Http::withToken($token)
    //             ->post("$this->baseUrl/lesson-plan/v1/finalize-metadata/$metadataId", $generatedMetadata);
    //         $response2Data = $response2->json();
    //         $finalizeId = $response2Data['detail'][0]['id'] ?? null;
    //         if (!$finalizeId) {
    //             throw new \Exception("No finalize ID returned from second API.");
    //         }
    //         // Wait another 10 seconds
    //         sleep(10);
    //         // Step 3: Finalize last phase
    //         $generatedAlignment = $service->generateAlignmentData($request->all());
    //         $response3 = Http::withToken($token)
    //             ->post("$this->baseUrl/lesson-plan/v1/instructional-framework-builder/$finalizeId", $generatedAlignment);
    //         $response3Data = $response3->json();
    //         sleep(10);
    //         return response()->json([
    //             'saveMetadataResponse' => $response1Data,
    //             'finalizeMetadataResponse' => $response2Data,
    //             'finalizeLastPhaseResponse' => $response3Data,
    //         ]);
    //     } catch (\Exception $e) {
    //         return response()->json(['error' => $e->getMessage()], 500);
    //     }
    // }
    public function finalize($id, Request $request)
    {
        $token = Session::get('token');

        try {
            $response = Http::withToken($token)
                ->post(
                    "{$this->baseUrl}/lesson-plan/v1/finalize-metadata/{$id}",
                    $request->all(),
                );

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function finalizeLastPhase($id, Request $request)
    {
        $token = Session::get('token');

        try {
            $response = Http::withToken($token)
                ->post(
                    "{$this->baseUrl}/lesson-plan/v1/instructional-framework-builder/{$id}",
                    $request->all(),
                );

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // public function getLessonPlan($id, Request $request)
    // {
    //     $token = Session::get('token');

    //     try {
    //         $response = Http::withToken($token)
    //             ->get(
    //                 "{$this->baseUrl}/lesson-plan/v1/instructional-framework-builder/{$id}",
    //             );

    //         return response()->json($response->json());
    //     } catch (\Exception $e) {
    //         return response()->json(['error' => $e->getMessage()], 500);
    //     }
    // }

    // public function getLessonPlan(
    //     string $id,
    //     CrazyGoldfishLessonService $service
    // ) {
    //     return response()->json([
    //         'data' => $service->fetchFinalLessonPlan(
    //             $id,
    //             request()->header('Authorization')
    //         )
    //     ]);
    // }

    public function getLessonPlan(
        string $id,
        CrazyGoldfishLessonService $service
    ) {
        $token = session('token');

        if (!$token) {
            abort(401, 'Authentication token missing');
        }

        return response()->json([
            'data' => $service->fetchFinalLessonPlan($id, $token)
        ]);
    }





    public function getLessonPlanMetadata($id)
    {
        try {
            $token = Session::get('token');

            $response = Http::withToken($token)
                ->get("{$this->baseUrl}/lesson-plan/v1/metadata/{$id}");

            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function getFinalizeMetadataStatus($id)
    {
        try {
            $token = Session::get('token');

            $response = Http::withToken($token)
                ->get("{$this->baseUrl}/lesson-plan/v1/finalize-metadata/{$id}");

            return response()->json($response->json(), $response->status());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
