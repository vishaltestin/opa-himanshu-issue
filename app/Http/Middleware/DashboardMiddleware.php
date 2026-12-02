<?php

namespace App\Http\Middleware;

use Closure;
use Sentinel;
class DashboardMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle($request, Closure $next)
    {


        if(Sentinel::check() && ((Sentinel::getUser()->roles()->first()->slug=='root') || (Sentinel::getUser()->roles()->first()->slug=='admin') || (Sentinel::getUser()->roles()->first()->slug=='wildwisdom')  || (Sentinel::getUser()->roles()->first()->slug=='sadmin')))
		{
		   return $next($request);
		}
		else
        {
            return redirect('./admin-dashboard');
        }

        //return $next($request);

    }
}
