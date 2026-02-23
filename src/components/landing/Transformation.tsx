"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";

function Counter({ value, suffixContent = "" }: { value: number, suffixContent?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            const obj = { val: 0 };
            gsap.to(obj, {
                val: value,
                duration: 2,
                ease: "power2.out",
                onUpdate: () => setCount(Math.floor(obj.val))
            });
        }
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {count}{suffixContent}
        </span>
    );
}

export default function Transformation() {
    return (
        <section className="py-32 px-6 bg-gradient-to-b from-bg-navy to-black relative overflow-hidden">
            {/* Decorative center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-purple/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <h2 className="text-4xl md:text-7xl font-heading font-black mb-24 tracking-tighter">
                    Real Change. <span className="text-primary-blue">Real Stats.</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="flex flex-col items-center">
                        <h3 className="text-7xl md:text-9xl font-heading font-black text-white mb-4 tracking-tighter">
                            <Counter value={85} suffixContent="%" />
                        </h3>
                        <p className="text-lg font-bold text-primary-purple uppercase tracking-widest">Confidence Boost</p>
                        <p className="text-foreground/50 mt-4 max-w-[250px]">Measured across 10,000+ active users globally.</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <h3 className="text-7xl md:text-9xl font-heading font-black text-white mb-4 tracking-tighter">
                            <Counter value={30} suffixContent="D" />
                        </h3>
                        <p className="text-lg font-bold text-primary-blue uppercase tracking-widest">Growth System</p>
                        <p className="text-foreground/50 mt-4 max-w-[250px]">Scientific habit loop built into every interaction.</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <h3 className="text-7xl md:text-9xl font-heading font-black text-white mb-4 tracking-tighter">
                            <Counter value={10} suffixContent="K+" />
                        </h3>
                        <p className="text-lg font-bold text-accent-pink uppercase tracking-widest">Growth Stories</p>
                        <p className="text-foreground/50 mt-4 max-w-[250px]">Introverts finding their voice and community.</p>
                    </div>
                </div>

                <div className="mt-32 p-12 rounded-[50px] glass-dark border-white/5 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 text-left">
                    <div className="flex-1">
                        <h4 className="text-3xl font-heading font-bold mb-4">From Introvert to Influencer.</h4>
                        <p className="text-foreground/60 leading-relaxed italic font-serif text-lg">
                            &quot;I used to avoid even basic phone calls. After 3 months with GrowthAI, I successfully
                            led my first team meeting at work. It's not just an app; it's a personality coach.&quot;
                        </p>
                        <p className="mt-4 font-bold text-primary-purple">— Leo J., Beta User</p>
                    </div>
                    <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary-purple to-accent-pink p-1 shrink-0">
                        <div className="w-full h-full rounded-full bg-bg-navy flex items-center justify-center text-4xl">
                            ✨
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
