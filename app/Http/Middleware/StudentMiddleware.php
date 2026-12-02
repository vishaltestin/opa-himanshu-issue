<?php

namespace App\Http\Middleware;

use Closure;
use Sentinel;

class StudentMiddleware
{
    public function handle($request, Closure $next)
    {
        if (Sentinel::check() && (Sentinel::getUser()->roles()->first()->slug == 'student')) {

            // 🔒 Session timeout (20 mins)
            $timeout = 20 * 60;

            if (session()->has('last_activity')) {

                $inactiveTime = time() - session('last_activity');

                if ($inactiveTime > $timeout) {

                    Sentinel::logout();

                    $request->session()->invalidate();
                    $request->session()->regenerateToken();

                    return redirect('./login')
                        ->with('message', 'Session expired due to inactivity');
                }
            }

            // ✅ Update activity
            session(['last_activity' => time()]);

            return $next($request);
        }

        return redirect('./login');
    }
}