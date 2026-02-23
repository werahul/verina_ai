"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import MagneticButton from "@/components/ui/MagneticButton";
import Link from "next/link";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!headingRef.current) return;

        const chars = headingRef.current.innerText.split(" ");
        headingRef.current.innerHTML = chars
            .map((char) => `<span class="inline-block opacity-0 translate-y-10">${char}&nbsp;</span>`)
            .join("");

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.to(headingRef.current!.children, {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.1,
                delay: 0.5,
            })
                .from(subtextRef.current, {
                    opacity: 0,
                    y: 20,
                    duration: 0.8,
                }, "-=0.5")
                .from(ctaRef.current, {
                    opacity: 0,
                    y: 20,
                    duration: 0.8,
                }, "-=0.6");

            // Floating animation for blobs
            gsap.to(".blob", {
                x: "random(-20, 20)",
                y: "random(-20, 20)",
                duration: "random(3, 5)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    each: 0.5,
                    from: "random",
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden pt-20"
        >
            {/* Background Blobs */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary-purple/20 rounded-full blur-[100px] blob pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-blue/20 rounded-full blur-[120px] blob pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-pink/10 rounded-full blur-[150px] blob pointer-events-none" />

            <div className="relative z-10 text-center max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-block px-4 py-1.5 rounded-full glass border-white/10 text-xs font-bold uppercase tracking-widest text-primary-purple mb-8"
                >
                    Your AI Growth Companion
                </motion.div>

                <h1
                    ref={headingRef}
                    className="text-5xl md:text-7xl font-heading font-extrabold leading-[1.1] mb-8 tracking-tighter"
                >
                    Verina AI: <br /> Not Artificial Intelligence. <br /> But your Active Listener.
                </h1>

                <p
                    ref={subtextRef}
                    className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
                >
                    Private Conversations. Real Understanding. Verina AI is a next-generation AI companion
                    designed for meaningful, private, and thoughtful reflection.
                </p>

                <div
                    ref={ctaRef}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <MagneticButton>
                        <Link
                            href="#journey"
                            className="px-10 py-4 rounded-full bg-primary-purple text-white font-bold text-lg shadow-2xl shadow-primary-purple/40 hover:scale-105 transition-transform flex items-center gap-2 cursor-none"
                        >
                            Start Your Journey
                        </Link>
                    </MagneticButton>

                    <button className="text-sm font-bold tracking-wider uppercase hover:text-primary-purple transition-colors flex items-center gap-2 group cursor-none">
                        <span className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary-purple group-hover:bg-primary-purple/10 transition-all">
                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="translate-x-0.5">
                                <path d="M12.5 7.5L3.5 13L3.5 2L12.5 7.5Z" fill="currentColor" />
                            </svg>
                        </span>
                        Try Demo
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to Explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary-purple to-transparent" />
            </motion.div>
        </section>
    );
}
