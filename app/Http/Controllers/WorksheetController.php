<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class WorksheetController extends Controller
{
    private $baseUrl;

    public function __construct()
    {
        $this->baseUrl = env('CG_API_BASE_URL');
    }

    // ----------------------------
    // Initialize Worksheet Metadata
    // ----------------------------
    public function saveMetadata(Request $request)
    {
        try {


$validator = Validator::make($request->all(), [
                    'board' => 'required|string', 
                    'grade' => 'required|string',                    
                    'topic' => 'required|string',
                    'subject' => 'required|string',
                    'number_of_questions' => 'required|string',
                    'question_distribution' => 'required|string',
                    'difficulty_level_distribution' => 'required|string',
                    'bloom_taxonomy_distribution' => 'required|string'
                ]);
    
                if ($validator->fails()) {
                    return response()->json(['error' => $validator->errors()->all()]);
                }





            $token = $request->bearerToken();

            $payload = [
                "board" => $request->board,
                "topic" => $request->topic,
                "grade" => $request->grade,
                "subject" => $request->subject,
                "number_of_questions" => $request->number_of_questions,
                "question_distribution" => $request->question_distribution,
                "difficulty_level_distribution" => $request->difficulty_level_distribution,
                "bloom_taxonomy_distribution" => $request->bloom_taxonomy_distribution
            ];

            $response = Http::withToken($token)
                ->asMultipart()
                ->post("$this->baseUrl/worksheet/v1/metadata", $payload);

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // ----------------------------
    // Configure worksheet questions
    // ----------------------------
    public function questionConfig($id, Request $request)
    {
        try {
            $token = $request->bearerToken();

            $response = Http::withToken($token)
                ->post("$this->baseUrl/worksheet/v1/question-config/$id", $request->all());

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // ----------------------------
    // Generate Worksheet
    // ----------------------------
    public function generateWorksheet($id, Request $request)
    {
        try {
            $token = $request->bearerToken();

            $response = Http::withToken($token)
                ->post("$this->baseUrl/worksheet/v1/generate-worksheet/$id", $request->all());

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // ----------------------------
    // Get Worksheet Result
    // ----------------------------
    public function getWorksheet($id, Request $request)
    {
        try {
            $token = $request->bearerToken();

            $response = Http::withToken($token)
                ->get("$this->baseUrl/worksheet/v1/generate-worksheet/$id");

            return response()->json($response->json());
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
