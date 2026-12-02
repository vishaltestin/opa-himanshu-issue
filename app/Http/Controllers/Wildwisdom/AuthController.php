<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use App\Models\School;
use App\Models\WsUser; // Using our new Model
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    /**
     * STUDENT REGISTRATION
     */
    public function registerStudent(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:ws_users,email', // Check new table
            'phone_number' => 'required|string|max:20',
            'grade' => 'required|string|max:50',
            'password' => 'required|string|min:8|confirmed',
            'school_code' => 'required|string|exists:ws_schools,unique_code',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $school = School::where('unique_code', $request->school_code)->first();

        $student = WsUser::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'student',
            'school_id' => $school->id,
            'phone_number' => $request->phone_number,
            'grade' => $request->grade,
        ]);

        // Sanctum Token Generation (Replaces session login)
        $token = $student->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'message' => 'Student registered successfully',
            'token' => $token,
            'user' => $student->load('school')
        ], 201);
    }

    /**
     * TEACHER REGISTRATION
     */
    public function registerTeacher(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:ws_users,email',
            'phone_number' => 'required|string|max:20',
            'password' => 'required|string|min:8|confirmed',
            'school_code' => 'required|string|exists:ws_schools,unique_code',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $school = School::where('unique_code', $request->school_code)->first();

        $teacher = WsUser::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'teacher',
            'school_id' => $school->id,
            'phone_number' => $request->phone_number,
        ]);

        $token = $teacher->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => 'success',
            'message' => 'Teacher registered successfully',
            'token' => $token,
            'user' => $teacher->load('school')
        ], 201);
    }

    /**
     * UNIFIED LOGIN
     */
    public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    // 1. Manually find the user
    $user = WsUser::where('email', $request->email)->first();

    // 2. Check if user exists and password is correct
    if (!$user || !Hash::check($request->password, $user->password)) {
        return response()->json([
            'status' => 'error', 
            'message' => 'Invalid credentials'
        ], 401);
    }

    // 3. Generate the token manually
    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'status' => 'success',
        'message' => 'Logged in successfully',
        'token' => $token,
        'user' => $user->load('school')
    ], 200);
}

    /**
     * LOGOUT (Token Revocation)
     */
    public function logout(Request $request)
    {
        // Explicitly grab the Sanctum user
        $user = auth('ws_api')->user();
        
        if ($user) {
            $user->currentAccessToken()->delete();
        }

        return response()->json([
            'status' => 'success', 
            'message' => 'Logged out successfully'
        ], 200);
    }
}