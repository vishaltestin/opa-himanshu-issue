<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
// ARCHITECTURE NOTE: 
// The legacy Sentinel/Web guard aggressively overrides the default request user.
// We explicitly resolve the Sanctum 'ws_api' user here and bind it to the request 
// so our V2 Controllers can remain clean and use standard $request->user() calls.
// TODO: Remove this setUserResolver patch once the legacy auth system is fully deprecated.

class CheckRole {
    public function handle(Request $request, Closure $next, ...$roles) {
        
        // 1. Explicitly grab the user from your new Sanctum/ws_api guard
        $user = auth('ws_api')->user() ?? auth('sanctum')->user() ?? $request->user();

        // 2. Check if they exist and have the right role
        if (!$user || !in_array($user->role, $roles)) {
            return response()->json(['message' => 'Forbidden'], 403);
        }

        // 3. Force Laravel to remember this user for the rest of the V2 request!
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        return $next($request);
    }
}