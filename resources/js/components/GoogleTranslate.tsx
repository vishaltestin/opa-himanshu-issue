import { useEffect, useRef } from 'react';

declare global {
    interface Window {
        google: any;
        googleTranslateElementInit: () => void;
        __googleTranslateInitialized?: boolean;
    }
}

const GLOBAL_NODE_ID = 'google_translate_element_global';
const SCRIPT_ID = 'google-translate-script';

function getOrCreateGlobalNode(): HTMLDivElement {
    let node = document.getElementById(GLOBAL_NODE_ID) as HTMLDivElement | null;
    if (!node) {
        node = document.createElement('div');
        node.id = GLOBAL_NODE_ID;
        // Keep it hidden on body until a navbar adopts it
        node.style.display = 'none';
        document.body.appendChild(node);
    }
    return node;
}

function initTranslate() {
    if (window.__googleTranslateInitialized || !window.google?.translate) return;
    window.__googleTranslateInitialized = true;
    new window.google.translate.TranslateElement(
        {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,ta,mr,as',
            autoDisplay: false,
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        GLOBAL_NODE_ID
    );
}

export default function GoogleTranslate() {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const globalNode = getOrCreateGlobalNode();

        // Adopt the node into this navbar's container
        globalNode.style.display = '';
        container.appendChild(globalNode);

        // Set up the script callback
        window.googleTranslateElementInit = initTranslate;

        if (!document.getElementById(SCRIPT_ID)) {
            const script = document.createElement('script');
            script.id = SCRIPT_ID;
            script.src =
                'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            script.async = true;
            document.body.appendChild(script);
        } else {
            initTranslate();
        }

        return () => {
            // CRITICAL: before this navbar unmounts, rescue the node to body
            // so React doesn't destroy it when it removes the container div
            globalNode.style.display = 'none';
            document.body.appendChild(globalNode);
        };
    }, []);

    return <div ref={containerRef} />;
}