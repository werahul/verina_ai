"use client";

import { motion } from "framer-motion";
import {
    Bot,
    Target,
    ShieldCheck,
    MessageSquarePlus,
    BrainCircuit,
    UserRoundCheck
} from "lucide-react";

const features = [
    {
        icon: BrainCircuit,
        title: "Emotionally Aware",
        description: "Verina understands context and adapts to your tone, providing thoughtful, human-like responses.",
        glow: "bg-primary-purple/20"
    },
    {
        icon: MessageSquarePlus,
        title: "Contextual Understanding",
        description: "Our AI remembers the nuances of your previous chats to build a deep, ongoing understanding of you.",
        glow: "bg-primary-blue/20"
    },
    {
        icon: ShieldCheck,
        title: "Private and Secure",
        description: "Your conversations are completely confidential. We never sell your data or use it for public feeds.",
        glow: "bg-accent-pink/20"
    },
    {
        icon: Bot,
        title: "24/7 Active Listening",
        description: "Whether it's 3 AM or mid-day, Verina is always available to listen and help you reflect.",
        glow: "bg-primary-purple/20"
    },
    {
        icon: Target,
        title: "Growth-Focused Insights",
        description: "Get personalized insights designed to help you process emotions and set meaningful personal goals.",
        glow: "bg-primary-blue/20"
    },
    {
        icon: UserRoundCheck,
        title: "Reflection Partner",
        description: "Organize your thoughts and build clarity with an intelligent support system built for you.",
        glow: "bg-accent-pink/20"
    }
];

export default function FeaturesGrid() {
    return (
        <section id="features" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-6xl font-heading font-black mb-6 tracking-tight">
                            Tools for your <span className="text-gradient">Evolution.</span>
                        </h2>
                        <p className="text-lg text-foreground/60 leading-relaxed">
                            We combined advanced psychological frameworks with state-of-the-art AI
                            to give you the ultimate toolkit for social mastery.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="group p-10 rounded-[40px] glass border-white/5 relative overflow-hidden cursor-none"
                        >
                            <div className={`absolute -top-10 -right-10 w-40 h-40 ${feature.glow} rounded-full blur-[60px] group-hover:blur-[80px] transition-all duration-500`} />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-primary-purple group-hover:text-white transition-all duration-500">
                                    <feature.icon size={32} />
                                </div>

                                <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-primary-purple transition-colors">
                                    {feature.title}
                                </h3>

                                <p className="text-foreground/60 leading-relaxed font-sans group-hover:text-foreground/80 transition-colors">
                                    {feature.description}
                                </p>
                            </div>

                            <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-purple opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                                Learn More
                                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
