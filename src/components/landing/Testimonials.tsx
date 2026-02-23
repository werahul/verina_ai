"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        text: "GrowthAI completely changed how I approach social situations. The AI coach is surprisingly empathetic.",
        author: "Sarah L.",
        role: "UX Designer",
        emoji: "💖"
    },
    {
        text: "The social challenges are game-changers. I went from being a wallflower to actually starting conversations.",
        author: "James T.",
        role: "College Student",
        emoji: "🚀"
    },
    {
        text: "Finally, an app that focuses on internal growth rather than just external metrics. Truly supportive.",
        author: "Elena R.",
        role: "Marketing Manager",
        emoji: "✨"
    },
    {
        text: "The role-play feature helped me nail my job interview. I've never felt more prepared.",
        author: "Mark D.",
        role: "Software Engineer",
        emoji: "💼"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-heading font-black mb-16 text-center">
                    Trusted by <span className="text-accent-pink">thousands</span> of seekers.
                </h2>

                <div className="flex flex-nowrap gap-6 animate-scroll pointer-events-none">
                    {/* Double the array for infinite scroll effect */}
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <div
                            key={i}
                            className="min-w-[350px] md:min-w-[450px] p-8 rounded-[35px] glass border-white/5 flex flex-col justify-between"
                        >
                            <div className="mb-6">
                                <Quote className="text-primary-purple mb-4" size={32} />
                                <p className="text-lg md:text-xl font-sans text-foreground/80 leading-relaxed italic">
                                    &quot;{t.text}&quot;
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-2xl">
                                    {t.emoji}
                                </div>
                                <div>
                                    <p className="font-bold text-white">{t.author}</p>
                                    <p className="text-xs text-foreground/50 uppercase tracking-widest">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
}
