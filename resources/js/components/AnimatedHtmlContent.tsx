"use client";

import { memo, useEffect, useMemo } from "react";
import { motion, useAnimate, stagger } from "framer-motion";
import DOMPurify from 'dompurify';
import parse from 'html-react-parser';

type Props = {
    html?: string;
};



export function AnimatedHtmlContent({ html }: { html: string }) {
    const [scope, animate] = useAnimate();

    useEffect(() => {
        animate(
            ".logo-title",
            { opacity: [0, 1], y: [20, 0] },
            { duration: 0.6, ease: "easeOut" }
        );

        // Intro line
        animate(
            ".cms-intro-line",
            { opacity: [0, 1], y: [24, 0] },
            { duration: 0.6, delay: 0.25, ease: "easeOut" }
        );

        // SVG mark
        animate(
            "svg",
            { opacity: [0, 1], scale: [0.85, 1] },
            { duration: 0.6, delay: 0.45, ease: "easeOut" }
        );
    }, [animate]);

    return (
        <motion.div ref={scope}>
            <HtmlContent html={html} />
        </motion.div>
    );
}

export const HtmlContent = memo(({ html = '' }: Props) => {
    const parsed = useMemo(() => {
        if (!html) return null;

        const cleanHtml = DOMPurify.sanitize(html, {
            USE_PROFILES: { html: true, svg: true },
            ADD_TAGS: ['svg', 'path', 'g'],
            ADD_ATTR: [
                'viewBox',
                'preserveAspectRatio',
                'fill',
                'stroke',
                'd',
                'transform',
                'width',
                'height',
                'xmlns',
            ],
        });

        return parse(cleanHtml);
    }, [html]);

    return <>{parsed}</>;
});