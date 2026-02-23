"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mic, Zap, BarChart3 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        icon: Mic,
        title: "Talk Freely",
        description: "Start a conversation anytime. Express your thoughts, feelings, and dilemmas without holding back. Our AI hears the words you don't say.",
        number: "01"
    },
    {
        icon: Zap,
        title: "Get Personalized Guidance",
        description: "Receive instant, tailored advice and feedback. We analyze your communication patterns to help you refine your social approach.",
        number: "02"
    },
    {
        icon: BarChart3,
        title: "Practice & Grow",
        description: "Engage in specific confidence challenges. Track your progress daily and witness your personality evolve in real-time.",
        number: "03"
    }
];

export default function HowItWorks() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "+=3000",
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                },
            });

            tl.to(sectionRef.current, {
                x: "-200vw",
                ease: "none",
                duration: 2,
            })
                .to({}, { duration: 0.5 }); // Extra padding at the end to "freeze" the last slide
        }, triggerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={triggerRef} className="overflow-hidden bg-bg-navy border-y border-white/5">
            <div
                ref={sectionRef}
                className="h-screen w-[300vw] flex flex-row relative"
            >
                {steps.map((step, index) => (
                    <section
                        key={index}
                        className="h-full w-screen flex flex-col items-center justify-center px-6 relative"
                    >
                        <div className="absolute top-10 left-10 text-[15rem] font-heading font-black text-white/5 pointer-events-none select-none">
                            {step.number}
                        </div>

                        <div className="max-w-4xl w-full flex flex-col md:flex-row items-center gap-12 md:gap-20 z-10">
                            <div className="w-48 h-48 md:w-64 md:h-64 rounded-[40px] bg-gradient-to-br from-primary-purple to-primary-blue flex items-center justify-center shrink-0 shadow-2xl shadow-primary-purple/20">
                                <step.icon size={80} className="text-white" />
                            </div>

                            <div className="flex flex-col text-center md:text-left">
                                <span className="text-primary-purple font-bold tracking-[0.2em] uppercase text-sm mb-4">Step {step.number}</span>
                                <h3 className="text-4xl md:text-7xl font-heading font-black mb-8 leading-tight">
                                    {step.title}
                                </h3>
                                <p className="text-lg md:text-xl text-foreground/60 leading-relaxed font-sans max-w-xl">
                                    {step.description}
                                </p>
                            </div>
                        </div>

                        {/* Progress indicator */}
                        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4">
                            {steps.map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1.5 transition-all duration-500 rounded-full ${i === index ? 'w-12 bg-primary-purple' : 'w-3 bg-white/20'}`}
                                />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
