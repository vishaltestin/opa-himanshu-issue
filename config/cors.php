<?php

return [

    'paths' => [
        'api/*'
    ],

    'allowed_methods' => ['GET', 'POST'],

    'allowed_origins' => [
        'http://localhost:8000',
        'https://opa.digitalfueled.in',
        "http://localhost:4321",
        "https://digitalfueled.in/vishal/wildwisdom",
        "https://digitalfueled.in",
        "https://wildwisdom.wwfindia.org/",
        "https://demo-opa.wwfindia.org"
    ],

    'allowed_origins_patterns' => [],

   
     'allowed_headers' => ['Content-Type', 'Authorization', 'X-Requested-With'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => true,

];
