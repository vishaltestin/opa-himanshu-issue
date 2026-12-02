<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;


class AuthToken
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();

        if (!$token) {
            $token = $request->header('X-Auth-Token');
        }
        if (!$token) {
            return response()->json([
                'error' => 'Authorization token missing'
            ], 401);
        }
        if (!session()->has('token')) {
            session(['token' => $token]);
        }
        return $next($request);
    }
}
