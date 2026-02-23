"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import Link from "next/link";

export default function CTASection() {
    return (
        <section id="join" className="py-24 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-purple/5 pointer-events-none" />

            <div className="max-w-5xl mx-auto glass-dark rounded-[60px] p-12 md:p-24 text-center border-white/10 relative overflow-hidden">
                {/* Animated background glow */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ repeat: Infinity, duration: 8 }}
                    className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary-purple/20 blur-[120px] rounded-full"
                />

                <div className="relative z-10">
                    <h2 className="text-4xl md:text-7xl font-heading font-black mb-8 leading-tight tracking-tighter">
                        Your thoughts deserve <br />
                        <span className="text-gradient">a space that listens.</span>
                    </h2>

                    <p className="text-xl text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Join Verina AI and experience conversations designed for clarity, growth, and understanding.
                        Start a conversation that matters today.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <MagneticButton>
                            <Link
                                href="#"
                                className="px-12 py-5 rounded-full bg-primary-purple text-white font-bold text-xl shadow-2xl shadow-primary-purple/40 hover:scale-105 transition-all flex items-center gap-3 cursor-none"
                            >
                                Start Your Growth Journey
                                <svg width="20" height="20" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </MagneticButton>
                    </div>

                    <p className="mt-8 text-sm text-foreground/40 font-medium">Free 7-day trial. No credit card required.</p>
                </div>
            </div>

            <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-purple rounded-lg flex items-center justify-center">
                        <span className="text-white font-black text-lg">V</span>
                    </div>
                    <span className="font-heading font-bold text-lg">Verina AI</span>
                </div>

                <div className="flex items-center gap-8 text-sm font-medium text-foreground/40">
                    <Link href="/privacy" className="hover:text-primary-purple transition-colors">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-primary-purple transition-colors">Terms of Service</Link>
                    <a href="#" className="hover:text-primary-purple transition-colors">Twitter</a>
                    <a href="#" className="hover:text-primary-purple transition-colors">Contact</a>
                </div>

                <p className="text-xs text-foreground/30">© 2026 GrowthAI. All rights reserved.</p>
            </footer>
        </section>
    );
}
