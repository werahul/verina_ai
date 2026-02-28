"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MagneticButton from "./MagneticButton";
import Logo from "./Logo";

export default function Navbar() {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }

            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`fixed top-0 left-0 right-0 z-[1000] px-6 py-4 transition-all duration-300 ${isScrolled ? "bg-onyx/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
                        }`}
                >
                    <div className="max-w-7xl mx-auto flex items-center justify-between">
                        <Link href="/" className="group">
                            <Logo iconColor="text-nectarine" textColor="text-wheat" className="group-hover:opacity-80 transition-opacity" />
                        </Link>

                        <div className="hidden md:flex items-center gap-8">
                            <Link href="#problem" className="text-sm font-medium hover:text-oceanic transition-colors">Why us?</Link>
                            <Link href="#how-it-works" className="text-sm font-medium hover:text-oceanic transition-colors">How it works</Link>
                            <Link href="#features" className="text-sm font-medium hover:text-oceanic transition-colors">Features</Link>
                        </div>

                        <MagneticButton>
                            <Link
                                href="#join"
                                className="px-6 py-2.5 rounded-full bg-oceanic text-white text-sm font-bold shadow-lg shadow-oceanic/25 hover:bg-oceanic/90 transition-all flex items-center gap-2 cursor-none"
                            >
                                Start Journey
                            </Link>
                        </MagneticButton>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}
