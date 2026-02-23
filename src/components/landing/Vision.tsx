"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Zap } from "lucide-react";

export default function Vision() {
    return (
        <section className="py-24 px-6 relative overflow-hidden bg-bg-navy/30">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary-purple font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Philosophy</span>
                        <h2 className="text-4xl md:text-6xl font-heading font-black mb-8 leading-tight">
                            AI should enhance <br />
                            <span className="text-gradient">Emotional Intelligence.</span>
                        </h2>
                        <p className="text-xl text-foreground/60 leading-relaxed mb-8 font-sans">
                            Verina AI aims to redefine human–AI interaction by creating technology that listens,
                            understands, and supports personal development. We believe your digital experience
                            should leave you feeling more clear, not more distracted.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: Sparkles, text: "No public feeds or comparison-driven interactions" },
                                { icon: Heart, text: "No distraction-focused algorithms" },
                                { icon: Zap, text: "Built for personal understanding and growth" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-foreground/80 font-medium">
                                    <div className="w-10 h-10 rounded-xl bg-primary-purple/10 flex items-center justify-center text-primary-purple shrink-0">
                                        <item.icon size={20} />
                                    </div>
                                    <span>{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="aspect-square rounded-[60px] glass-dark border-white/10 flex items-center justify-center p-12 overflow-hidden relative">
                            {/* Decorative elements */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-purple/10 to-primary-blue/10" />
                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                    rotate: [0, 5, 0]
                                }}
                                transition={{ repeat: Infinity, duration: 10 }}
                                className="w-64 h-64 bg-primary-purple/20 rounded-full blur-[80px]"
                            />

                            <div className="relative z-10 text-center">
                                <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
                                    <Sparkles size={48} className="text-primary-purple" />
                                </div>
                                <p className="text-2xl font-heading font-bold mb-4">Focus on Clarity</p>
                                <p className="text-foreground/50 text-sm max-w-xs mx-auto">
                                    Designed for meaningful conversations that matter to you.
                                </p>
                            </div>
                        </div>

                        {/* Absolute floating cards */}
                        <div className="absolute -top-6 -right-6 p-4 glass rounded-2xl border-white/10 shadow-xl hidden md:block">
                            <p className="text-xs font-bold text-accent-pink uppercase tracking-widest">Safe Space</p>
                        </div>
                        <div className="absolute -bottom-6 -left-6 p-4 glass rounded-2xl border-white/10 shadow-xl hidden md:block">
                            <p className="text-xs font-bold text-primary-blue uppercase tracking-widest">Real Growth</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
