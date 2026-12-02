import { Toaster } from '@/components/ui/sonner';
import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';

import 'bootstrap-icons/font/bootstrap-icons.css';
import 'font-awesome/css/font-awesome.min.css';

import '../css/app.css';
import '../css/header.css';
import '../css/styles.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

declare global {
    interface Window {
        gtag: (...args: any[]) => void;
    }
}

// 👇 Create Query Client instance once
// const queryClient = new QueryClient();
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
        },
    },
});

const appName = import.meta.env.VITE_APP_NAME || 'One Planet Academy';

router.on('navigate', (event) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        const currentUrl = event.detail.page.url;
        
        window.gtag('config', 'G-KWWSMJGTM1', { page_path: currentUrl });
        window.gtag('config', 'G-XQCHKKV9QG', { page_path: currentUrl });
    }
});

createInertiaApp({
    title: (title) => (title ? `${title}` : appName),
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <QueryClientProvider client={queryClient}>
                <GoogleReCaptchaProvider reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}>
                    {/* Global auth initializer */}
                    {/* <AuthInitializer /> */}
                    <App {...props} />
                    {/* <ReactQueryDevtools initialIsOpen={false} /> */}
                    <Toaster
                        theme="light"
                        position="top-center"
                        offset="60px"
                        toastOptions={{
                            className: 'min-h-[4rem] !text-sm',
                            style: {
                                padding: '14px 30px',
                            },
                        }}
                        richColors
                        closeButton
                    />
                </GoogleReCaptchaProvider>
            </QueryClientProvider>,
        );
    },
    progress: {
        color: '#be4c46',
    },
});


if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then((registration) => {
            console.log('ServiceWorker registration successful with scope: ', registration.scope);
        }).catch((error) => {
            console.error('ServiceWorker registration failed: ', error);
        });
    });
}