<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Jenssegers\Agent\Agent;
use App\ActivityLog;
use Torann\GeoIP\Facades\GeoIP;
use App\UserSession;
use Illuminate\Support\Facades\Cache;
use Sentinel;
use Illuminate\Support\Facades\Session;


class TrackUserActivity
{
    public function handle(Request $request, Closure $next)
    {
      
    


    
    $start = microtime(true);

        $response = $next($request);

        $agent = new Agent();

         $ip = $request->ip();


/*
       if (in_array($ip, ['127.0.0.1', '::1'])) {
    $location = (object)[
        'country' => 'Local',
        'city' => 'Local',
        'state' => null,       
    ];
} else {
    $location = safeCacheRemember(
    'geoip_'.$ip,
    now()->addDay(),
    fn () => GeoIP::getLocation($ip)
);
}*/

$data = getIPinfo($ip);

$country = $data['country'] ?? 'Unknown';
$city    = $data['city'] ?? 'Unknown';
$region  = $data['region'] ?? null;
$timezone = $data['timezone'] ?? 'UTC';

        ActivityLog::create([
            'user_id'    => Sentinel::getUser()->id ?? null,
            'session_id' => session()->getId(),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'url'        => $request->fullUrl(),
            'method'     => $request->method(),
            'referrer'   => $request->headers->get('referer'),
            'device'     => $agent->device(),
            'browser'    => $agent->browser(),
            'platform'   => $agent->platform(),
            'country'    =>  $country,
            'city'       => $city,
            'region'     => $region,
            'timezone'   => $timezone,
            'response_time' => (microtime(true) - $start) * 1000,
        ]);




         UserSession::updateOrCreate(
            ['session_id' => session()->getId()],
            [
                'user_id'          => Sentinel::getUser()->id ?? null,
                'ip_address'       => $request->ip(),
                'country'          => $country,
                'city'             => $city,
                'last_activity_at' => now(),
                'started_at'       => now(),
            ]
        );



        return $response;
    }
}



