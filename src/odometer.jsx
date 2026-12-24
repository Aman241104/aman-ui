"use client";

// Odometer. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/odometer
import { useEffect, useRef, useState } from "react";

// Odometer: each digit is a strip of 0–9 that rolls to its value when it scrolls into view and on every change.
// The real number is what screen readers get; the strips are decoration.
const css = `
.odm { display: inline-flex; line-height: 1.1em; font-variant-numeric: tabular-nums; }
.odm-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.odm-d { display: inline-block; height: 1.1em; overflow: hidden; }
.odm-strip { display: flex; flex-direction: column; transition: transform var(--odm-ms) cubic-bezier(.22, 1, .36, 1) var(--odm-delay); }
.odm-strip > span, .odm-s { height: 1.1em; text-align: center; }
@media (prefers-reduced-motion: reduce) { .odm-strip { transition: none; } }
`;

export default function Odometer({ value, format = (n) => n.toLocaleString("en-US"), duration = 900, stagger = 60, className = "" }) {
    const ref = useRef(null);
    const [seen, setSeen] = useState(false);
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.4 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, []);
    const text = format(value);
    const chars = [...text];
    return (
        <span ref={ref} className={`odm ${className}`}>
            <style href="odometer" precedence="medium">{css}</style>
            <span className="odm-sr">{text}</span>
            {chars.map((c, i) => {
                const place = chars.length - i;      // keyed from the right, so units stay units when the number grows
                return /\d/.test(c) ? (
                    <span key={place} className="odm-d" aria-hidden="true">
                        <span className="odm-strip" style={{ transform: `translateY(${seen ? -c * 1.1 : 0}em)`, "--odm-ms": `${duration}ms`, "--odm-delay": `${(place - 1) * stagger}ms` }}>
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => <span key={d}>{d}</span>)}
                        </span>
                    </span>
                ) : <span key={place} className="odm-s" aria-hidden="true">{c}</span>;
            })}
        </span>
    );
}
