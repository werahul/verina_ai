"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            if ((e.target as HTMLElement).tagName === "A" ||
                (e.target as HTMLElement).tagName === "BUTTON" ||
                (e.target as HTMLElement).closest("button") ||
                (e.target as HTMLElement).closest("a")) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [cursorX, cursorY]);

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-primary-purple pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
            style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
                left: -16,
                top: -16,
            }}
            animate={{
                scale: isHovering ? 2.5 : 1,
                backgroundColor: isHovering ? "rgba(124, 58, 237, 0.3)" : "rgba(124, 58, 237, 0)",
            }}
        >
            <motion.div
                className="w-1 h-1 bg-white rounded-full"
                animate={{ scale: isHovering ? 0 : 1 }}
            />
        </motion.div>
    );
}
