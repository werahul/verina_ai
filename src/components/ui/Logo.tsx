import React from "react";

interface LogoProps {
    className?: string;
    iconColor?: string;
    textColor?: string;
}

export default function Logo({
    className = "",
    iconColor = "text-oceanic",
    textColor = "text-wheat"
}: LogoProps) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            {/* Icon portion: Dot and Pill */}
            <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={iconColor}
            >
                <circle cx="8" cy="12" r="4.5" fill="currentColor" />
                <rect
                    x="18"
                    y="4"
                    width="8.5"
                    height="22"
                    rx="4.25"
                    transform="rotate(35 22 15)"
                    fill="currentColor"
                />
            </svg>
            {/* Text portion */}
            <span className={`text-xl font-heading font-bold tracking-tight ${textColor}`}>
                verina ai
            </span>
        </div>
    );
}
