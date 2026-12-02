<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use App\Models\School;
use App\Models\WsUser;
use App\Jobs\SendSchoolRegistrationEmailJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class SchoolController extends Controller
{
    public function registerSchool(Request $request, $category_slug)
    {
        $category = \App\Models\WsCategory::where('slug', $category_slug)->first();
        if (!$category) {
            return response()->json(['status' => 'error', 'message' => 'Invalid Platform Category'], 404);
        }
        $validated = $request->validate([
            'school_name'        => 'required|string|max:255',
            'address'            => 'required|string',
            'school_city'       => 'required|string', 
            'school_state'      => 'required|string',
            'pincode'            => 'required|numeric',
            'board'              => 'required|string',
            'affiliation_number' => 'required|alpha_num|unique:ws_schools,school_affiliation_number',
            'principal_name'     => 'required|string',
            'principal_email'    => 'required|email',
            'school_email'      => 'required|email|unique:ws_schools,school_email',
            'school_mobile'     => 'required|digits:10',
            'teacher_coordinator'=> 'required|string', 
            'teacher_name'       => 'required|string', 
            'teacher_email'      => 'required|email|unique:ws_users,email',
            'teacher_mobile'     => 'required|digits:10',
            'how_many_student'   => 'required|integer|min:40',
        ]);

        try {
            return DB::transaction(function () use ($validated,$category) {
                $uniqueCode = 'WS-' . strtoupper(Str::random(8));

                $school = School::create([
                    'category_id'               => $category->id,
                    'school_name'               => $validated['school_name'],
                    'school_address'            => $validated['address'],
                    'school_city'               => $validated['school_city'],
                    'school_state'              => $validated['school_state'],
                    'school_pincode'            => $validated['pincode'],
                    'school_board'              => $validated['board'],
                    'school_affiliation_number' => $validated['affiliation_number'],
                    'principal_name'            => $validated['principal_name'],
                    'principal_email'           => $validated['principal_email'],
                    'school_email'              => $validated['school_email'],
                    'school_contact_number'     => $validated['school_mobile'],
                    'teacher_first_name'        => $validated['teacher_coordinator'],
                    'teacher_last_name'         => $validated['teacher_name'],
                    'teacher_email'             => $validated['teacher_email'],
                    'teacher_mobile'            => $validated['teacher_mobile'],
                    'school_expected_students'  => $validated['how_many_student'],
                    'unique_code'               => $uniqueCode,
                ]);

                WsUser::create([
                    'school_id'    => $school->id,
                    'name'         => $validated['teacher_coordinator'] . ' ' . $validated['teacher_name'],
                    'email'        => $validated['teacher_email'],
                    'password'     => $uniqueCode, 
                    'role'         => 'teacher',
                    'phone_number' => $validated['teacher_mobile'],
                ]);

                SendSchoolRegistrationEmailJob::dispatch($school);

                return response()->json([
                    'status' => 'success',
                    'message' => 'School and Teacher created.',
                    'unique_code' => $uniqueCode
                ], 201);
            });
        } catch (\Exception $e) {
            return response()->json(['status' => 'error', 'message' => $e->getMessage()], 500);
        }
    }
    public function verifyCode($category_slug, $code)
{
    $category = \App\Models\WsCategory::where('slug', $category_slug)->first();
    if (!$category) {
        return response()->json(['status' => 'error', 'message' => 'Invalid Platform'], 404);
    }

    $school = \App\Models\School::where('unique_code', $code)
                                ->where('category_id', $category->id) 
                                ->first();

    if (!$school) {
        return response()->json([
            'status' => 'error',
            'message' => 'Invalid code for this platform.'
        ], 404);
    }

    return response()->json([
        'status' => 'success',
        'data' => [
            'school_name' => $school->school_name,
            'unique_code' => $school->unique_code
        ]
    ], 200);
}
}