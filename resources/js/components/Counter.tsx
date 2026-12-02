"use client";

import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef(null);

    const motionValue = useMotionValue(0);

    const springValue = useSpring(motionValue, {
        damping: 40,
        stiffness: 100,
    });

    const isInView = useInView(ref, {
        once: true,
        margin: "-50px",
    });

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    useEffect(() => {
        springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.floor(latest).toString();
            }
        });
    }, [springValue]);

    return (
        <span>
            <span ref={ref}>0</span>
            {suffix}
        </span>
    );
}

export default Counter;