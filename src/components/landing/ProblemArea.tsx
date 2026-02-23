"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, Ghost, UserX, TrendingDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const problems = [
    {
        icon: MessageCircle,
        title: "No one to talk to",
        description: "Loneliness can be overwhelming. We provide a 24/7 listener who actually understands.",
        color: "from-primary-purple/20 to-primary-purple/5"
    },
    {
        icon: Ghost,
        title: "Social Anxiety",
        description: "Fear of judgment holds you back. Practice social scenarios in a safe, judgment-free zone.",
        color: "from-primary-blue/20 to-primary-blue/5"
    },
    {
        icon: UserX,
        title: "Fear of Expression",
        description: "Struggling to find the right words? We help you find your voice and speak your truth.",
        color: "from-accent-pink/20 to-accent-pink/5"
    },
    {
        icon: TrendingDown,
        title: "Low Confidence",
        description: "Build self-esteem through daily challenges and positive reinforcement from your AI companion.",
        color: "from-primary-purple/20 to-primary-purple/5"
    }
];

export default function ProblemArea() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=1000",
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                }
            });

            tl.from(".problem-heading", {
                opacity: 0,
                y: 30,
                duration: 0.5,
                ease: "power3.out"
            })
                .from(cardsRef.current, {
                    opacity: 0,
                    y: 50,
                    stagger: 0.2,
                    duration: 1,
                    ease: "power4.out"
                }, "-=0.2");
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="problem"
            ref={sectionRef}
            className="py-24 px-6 relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20 problem-heading">
                    <h2 className="text-4xl md:text-6xl font-heading font-black mb-6 tracking-tight">
                        Connected Everywhere. <br /> <span className="text-primary-blue">Understood Nowhere.</span>
                    </h2>
                    <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
                        Modern digital platforms prioritize attention over emotional well-being.
                        Verina AI creates a focused, distraction-free environment where your thoughts are heard and valued.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {problems.map((problem, index) => (
                        <div
                            key={index}
                            ref={(el) => { cardsRef.current[index] = el; }}
                            className={`group p-8 rounded-3xl glass-dark border-white/5 hover:border-primary-purple/30 transition-all duration-500 relative overflow-hidden`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-purple/20 transition-all duration-500 text-primary-purple">
                                    <problem.icon size={28} />
                                </div>

                                <h3 className="text-xl font-heading font-bold mb-4 group-hover:text-primary-purple transition-colors">
                                    {problem.title}
                                </h3>

                                <p className="text-sm text-foreground/60 leading-relaxed font-sans">
                                    {problem.description}
                                </p>
                            </div>

                            {/* Decorative Glow */}
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary-purple/10 rounded-full blur-2xl group-hover:bg-primary-purple/20 transition-all" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary-blue/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-purple/5 rounded-full blur-[120px] pointer-events-none" />
        </section>
    );
}
