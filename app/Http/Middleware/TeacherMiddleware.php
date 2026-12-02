<?php

namespace App\Http\Middleware;

use Closure;
use Sentinel;

class TeacherMiddleware
{
    public function handle($request, Closure $next)
    {
        // 🔒 Check login + role
        if (Sentinel::check() && (Sentinel::getUser()->roles()->first()->slug == 'teacher')) {

            // 🔒 Session timeout logic (20 mins)
            $timeout = 20 * 60; // seconds

            if (session()->has('last_activity')) {

                $inactiveTime = time() - session('last_activity');

                if ($inactiveTime > $timeout) {

                    // Logout + destroy session
                    Sentinel::logout();

                    $request->session()->invalidate();
                    $request->session()->regenerateToken();

                    return redirect('./login')
                        ->with('message', 'Session expired due to inactivity');
                }
            }

            // ✅ Update last activity time
            session(['last_activity' => time()]);

            return $next($request);
        }

        return redirect('./login');
    }
}