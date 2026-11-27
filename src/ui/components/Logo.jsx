import React from "react";

/**
 * BioShift Logo Component
 * PNG-based logo with dynamic sizing
 */
export default function Logo({ size = 30, className = "" }) {
    return (
        <img
            src="/icon.png"
            alt="BioShift Logo"
            width={size}
            height={size}
            className={`drop-shadow-sm transition-transform duration-300 ${className}`}
            style={{ width: size, height: size }}
        />
    );
}

/**
 * BioShift Brand Component (Logo + Text)
 * Combines logo with branded text for headers and navigation
 */
export function Brand({ size = 30, showText = true, className = "" }) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <Logo size={size} className="group-hover:rotate-[-5deg] group-hover:scale-105" />
            {showText && (
                <span className="font-serif text-2xl font-semibold">BioShift</span>
            )}
        </div>
    );
}
