<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        api: __DIR__ . '/../routes/api.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
            \Bepsvpt\SecureHeaders\SecureHeadersMiddleware::class,
            \App\Http\Middleware\ContentSecurityPolicy::class,
        ]);

        $middleware->api(append: [
            \App\Http\Middleware\ContentSecurityPolicy::class,
        ]);

        $middleware->alias([
            'admin' => \App\Http\Middleware\DashboardMiddleware::class,
            'permission' => \App\Http\Middleware\PermissionMiddleware::class,
            'authtoken' => \App\Http\Middleware\AuthToken::class,
            'student' => \App\Http\Middleware\StudentMiddleware::class,
            'teacher' => \App\Http\Middleware\TeacherMiddleware::class,
            'citizen' => \App\Http\Middleware\CitizenMiddleware::class,
            'track.activity' => \App\Http\Middleware\TrackUserActivity::class,
            'track.session' =>     \App\Http\Middleware\TrackUserSession::class,
            'sentinel.guest' => \App\Http\Middleware\RedirectIfSentinelAuthenticated::class,
            'sentinel.auth' => \App\Http\Middleware\RequireSentinelAuth::class,
            'role' => \App\Http\Middleware\CheckRole::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
