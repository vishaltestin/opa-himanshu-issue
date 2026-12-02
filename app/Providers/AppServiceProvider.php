<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;


use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;
use League\Flysystem\Config;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

use Sentinel;
use Cartalyst\Sentinel\Checkpoints\ThrottlingException;


class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Schema::defaultStringLength(191);       
                
           /* $username = env('CG_USERNAME');
            $password = env('CG_PASSWORD');
            $response = Http::asForm()->post(env('AUTH_URL'), [
                'username' => $username,
                'password' => $password,
                'grant_type' => 'password',
            ]);
            $token = $response->json('access_token');            
            \Session::put('token', $token);*/
        
    }
}

