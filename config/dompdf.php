<?php

return [

    /*
    |--------------------------------------------------------------------------
    | DOMPDF Options
    |--------------------------------------------------------------------------
    |
    | These options are passed directly to Dompdf.
    | DO NOT remove DejaVu Sans – it is critical for math symbols.
    |
    */

    'options' => [

        // 🔑 REQUIRED for modern HTML
        'isHtml5ParserEnabled' => true,

        // 🔑 REQUIRED for images, fonts, SVGs
        'isRemoteEnabled' => true,

        // 🔑 REQUIRED for √ π ≥ ≤
        'defaultFont' => 'DejaVu Sans',

        // Performance & safety
        'isPhpEnabled' => false,
        'isJavascriptEnabled' => false,

        // Font handling
        'enable_font_subsetting' => true,

        // Layout handling
        'dpi' => 96,

        // Temp directory (important for Windows)
        'tempDir' => storage_path('app/dompdf'),

        // Font cache
        'fontDir' => storage_path('fonts'),
        'fontCache' => storage_path('fonts'),

        // Debugging (keep false in prod)
        'debugPng' => false,
        'debugKeepTemp' => false,
        'debugCss' => false,
        'debugLayout' => false,
        'debugLayoutLines' => false,
        'debugLayoutBlocks' => false,
        'debugLayoutInline' => false,
        'debugLayoutPaddingBox' => false,
    ],

    /*
    |--------------------------------------------------------------------------
    | PDF Rendering Options
    |--------------------------------------------------------------------------
    */

    'pdf' => [
        'default_paper_size'   => 'a4',
        'default_paper_orientation' => 'portrait',
    ],

];