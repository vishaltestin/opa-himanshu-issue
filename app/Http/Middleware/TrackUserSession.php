<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\UserSession;
use Torann\GeoIP\Facades\GeoIP;
use Illuminate\Support\Facades\Cache;
use Sentinel;
use Illuminate\Support\Facades\Session;


class TrackUserSession
{
    public function handle(Request $request, Closure $next)
    {
        $sessionId = session()->getId();
        $ip = $request->ip();

        // Geo (mandatory safe fallback)
      /* if (in_array($ip, ['127.0.0.1', '::1'])) {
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

        // Create session only once
        UserSession::firstOrCreate(
            ['session_id' => $sessionId],
            [
                'user_id'    => Sentinel::getUser()->id ?? null,
                'ip_address' => $ip,
                'country'    =>  $country,
                'city'       => $city,
                'started_at' => now(),
            ]
        );

        return $next($request);
    }
}
