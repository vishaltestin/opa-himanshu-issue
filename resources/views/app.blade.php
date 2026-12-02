<!DOCTYPE html>

<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark'=> ($appearance ?? 'system') == 'dark'])>

<head>

    <link rel="manifest" href="/manifest.json">
    <meta name="theme-color" content="#ffffff">
    <link rel="apple-touch-icon" href="/logo.png">

    <meta charset="utf-8">

    <meta name="viewport" content="width=device-width, initial-scale=1">

    

    <meta property="csp-nonce" content="{{ Vite::cspNonce() }}">

    <meta name="google-site-verification" content="VQ4JxrhaT8kvFiks1sf8wtDdOv0ItSL_B9CraRc-Y_Q" />

    <title inertia>{{ config('app.name') }}</title>



    <link rel="icon" href="favicon.ico" sizes="any">

    <link rel="icon" href="favicon.svg" type="image/svg+xml">

    <link rel="apple-touch-icon" href="logo.jpg">



    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet" />



    <script async src="https://www.googletagmanager.com/gtag/js?id=G-KWWSMJGTM1"></script>
    <script>
        window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());

        gtag('config', 'G-KWWSMJGTM1');
        gtag('config', 'G-XQCHKKV9QG');
    </script>

    @routes(nonce: Vite::cspNonce())

    @viteReactRefresh

    @vite('resources/js/app.tsx')

    @inertiaHead

</head>

<body class="font-sans antialiased !overflow-x-hidden flex flex-col min-h-[calc(100vh-1px)] bg-brand-25">





    @inertia




</body>

</html>