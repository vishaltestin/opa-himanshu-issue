<?php

namespace App\Http\Controllers\Wildwisdom;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    public function update(Request $request)
    {
        $user = auth('ws_api')->user();

        $validated = $request->validate([
            'phone_number' => 'nullable|string|max:20',
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        if ($request->filled('phone_number')) {
            $user->phone_number = $validated['phone_number'];
        }

        if ($request->filled('password')) {
            $user->password = Hash::make($validated['password']);
        }

        $user->save();

        return response()->json([
            'status' => 'success', 
            'message' => 'Profile updated successfully.',
            'user' => $user->load('school')
        ]);
    }
}