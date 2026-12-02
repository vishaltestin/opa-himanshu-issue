<?php

namespace App\Http\Middleware;

use Closure;
use Sentinel;

class RedirectIfSentinelAuthenticated
{
    public function handle($request, Closure $next)
    {
        if (Sentinel::check()) {
            return redirect('/');
        }

        return $next($request);
    }
}
