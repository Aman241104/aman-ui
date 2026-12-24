"use client";

// Drawn signature. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/signature
import { useEffect, useRef, useState } from "react";

// A handwritten name that writes itself when it scrolls into view, then gets underlined with one pen stroke.
const css = `
.sgn { display: inline-block; margin: 0; padding: 0 .2em; transform: rotate(-6deg); color: var(--accent, #d81f12); white-space: nowrap;
    font-family: var(--sgn-font, "Homemade Apple", "Segoe Script", cursive); font-weight: 400; line-height: 1.5; }
.sgn-t { display: block; }
.sgn svg { display: block; width: 92%; height: .34em; margin: -.16em 0 0 6%; overflow: visible; }
.sgn path { fill: none; stroke: currentColor; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 1; }
@media (prefers-reduced-motion: no-preference) {
    .sgn-t { clip-path: inset(-30% 100% -30% -5%); }
    .sgn path { stroke-dashoffset: 1; opacity: 0; }
    .sgn[data-on] .sgn-t { animation: sgn-write var(--sgn-ms) cubic-bezier(.65, 0, .35, 1) forwards; }
    .sgn[data-on] path { animation: sgn-line .5s cubic-bezier(.22, 1, .36, 1) var(--sgn-ms) forwards; }
    @keyframes sgn-write { to { clip-path: inset(-30% -5% -30% -5%); } }
    @keyframes sgn-line { from { stroke-dashoffset: 1; opacity: 1; } to { stroke-dashoffset: 0; opacity: 1; } }
}
`;

export default function Signature({ name, duration = 1200, className = "" }) {
    const ref = useRef(null);
    const [on, setOn] = useState(false);
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.6 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, []);
    return (
        <p ref={ref} className={`sgn ${className}`} data-on={on || undefined} style={{ "--sgn-ms": `${duration}ms` }}>
            <style href="signature" precedence="medium">{css}</style>
            <span className="sgn-t">{name}</span>
            <svg viewBox="0 0 320 28" preserveAspectRatio="none" aria-hidden="true"><path d="M18 22 Q165 11 308 4" pathLength="1" /></svg>
        </p>
    );
}
