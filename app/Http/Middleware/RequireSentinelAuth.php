<?php

namespace App\Http\Middleware;

use Closure;
use Sentinel;

class RequireSentinelAuth
{
    public function handle($request, Closure $next)
    {
        if (! Sentinel::check()) {
            return redirect('/login');
        }

        return $next($request);
    }
}
