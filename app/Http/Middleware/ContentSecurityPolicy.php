<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class ContentSecurityPolicy
{
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = Str::random(40);

        Vite::useCspNonce($nonce);

        $response = $next($request);

        if (app()->environment('local')) {
            return $response;
        }


        if ($request->is('admin-dashboard/*', 'laravel-filemanager', 'laravel-filemanager/*')) {

            $csp = "
                default-src 'self';
                base-uri 'self';
                object-src 'self' ;
                frame-ancestors 'self';
                form-action 'self';
                upgrade-insecure-requests;

                script-src
                    'self'
                    'unsafe-inline'
                    'unsafe-eval'
                    https://academy.wwfindia.org
                    https://www.google.com
                    https://www.gstatic.com
                    https://cdn.jsdelivr.net
                    https://cdnjs.cloudflare.com
                    https://cdn.ckeditor.com;

                style-src
                    'self'
                    'unsafe-inline'
                    https://fonts.googleapis.com
                    https://cdn.jsdelivr.net
                    https://cdnjs.cloudflare.com
                    https://cdn.ckeditor.com;

                img-src
                    'self'
                    data:
                    blob:
                    https:;

                font-src
                    'self'
                    data:
                    https://fonts.gstatic.com
                    https://fonts.googleapis.com
                    https://cdn.jsdelivr.net
                    https://cdnjs.cloudflare.com;

                connect-src
                    'self'
                    https:
                    wss:;

                frame-src
                    'self'
                    blob:
                    https://academy.wwfindia.org
                    https://docs.google.com
                    https://drive.google.com
                    https://join.wwfindia.org
                    https://www.google.com
                    https://recaptcha.google.com
                    https://www.youtube.com
                    https://www.youtube-nocookie.com;
            ";

        } else {

            

            $csp = "
                default-src 'self';
                base-uri 'self';
                object-src 'self';
                frame-ancestors 'self';
                form-action 'self';
                upgrade-insecure-requests;
                manifest-src 'self';

                script-src
                    'self'
    'unsafe-inline'
    blob:
                    https://academy.wwfindia.org
                    https://www.googletagmanager.com
                    https://translate.google.com
                    https://translate.googleapis.com
                    https://translate-pa.googleapis.com
                    https://www.google.com
                    https://www.gstatic.com
                    https://cdn.jsdelivr.net
                    https://cdnjs.cloudflare.com
                    https://cdn.ckeditor.com;

                style-src
                    'self'
                    'unsafe-inline'
                    https://fonts.googleapis.com
                    https://www.gstatic.com
                    https://cdn.jsdelivr.net
                    https://cdnjs.cloudflare.com
                    https://cdn.ckeditor.com;

                img-src
                    'self'
                    data:
                    blob:
                    https:;

                font-src
                    'self'
                    data:
                    https://fonts.gstatic.com
                    https://fonts.googleapis.com
                    https://cdn.jsdelivr.net
                    https://cdnjs.cloudflare.com;

                connect-src
                    'self'
                    https:
                    wss:
                     blob:;
                    
                worker-src
                    'self'
                    blob:;

                child-src
                    'self'
                    blob:;

                frame-src
                    'self'
                    blob:
                    https://academy.wwfindia.org
                    https://open.spotify.com
                    https://docs.google.com
                    https://drive.google.com
                    https://www.google.com
                    https://join.wwfindia.org
                    https://early-bird.mapunity.com
                    https://recaptcha.google.com
                    https://www.youtube.com
                    https://www.youtube-nocookie.com;
            ";
        }

        $response->headers->set(
            'Content-Security-Policy',
            preg_replace('/\s+/', ' ', trim($csp))
        );

        return $response;
    }
}