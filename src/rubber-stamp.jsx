"use client";

// Rubber stamp. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/rubber-stamp
// Worn rubber-ink stamp with double border, condensed capitals, SVG turbulence wear, and scroll-in landing.
import { useEffect, useId, useRef, useState } from "react";

const css = `
.stp-wrap { box-sizing: border-box; max-width: 100%; padding: 0.7em 0.5em; }
.stp-defs { position: absolute; width: 0; height: 0; overflow: hidden; pointer-events: none; }
.stp-mark { display: inline-block; max-width: 100%; box-sizing: border-box; color: var(--accent, #c41d12);
    border: 0.14em solid currentColor; border-radius: 0.14em; padding: 0.14em;
    transform: rotate(var(--stp-tilt, -8deg)); transform-origin: center; }
.stp-in { display: block; border: 0.06em solid currentColor; border-radius: 0.06em; padding: 0.24em 0.55em; text-align: center; }
.stp-txt { display: block; font-weight: 900; font-stretch: condensed; text-transform: uppercase;
    letter-spacing: 0.08em; line-height: 1.05; overflow-wrap: anywhere; }
.stp-sub { display: block; margin-top: 0.24em; padding-top: 0.22em; border-top: 0.05em solid currentColor;
    font: 700 max(12px, 0.42em)/1.2 ui-monospace, "Geist Mono", monospace; letter-spacing: 0.12em;
    text-transform: uppercase; }
@media (prefers-reduced-motion: no-preference) {
    .stp-mark[data-state="idle"] { opacity: 0; transform: rotate(var(--stp-tilt, -8deg)) scale(1.6); }
    .stp-mark[data-state="landed"] { animation: stp-land 180ms ease-in both; }
    @keyframes stp-land {
        from { opacity: 0; transform: rotate(var(--stp-tilt, -8deg)) scale(1.6); }
        to { opacity: 1; transform: rotate(var(--stp-tilt, -8deg)) scale(1); }
    }
}
`;

export default function RubberStamp({ text, sub, tilt = -8, className = "" }) {
    const filterId = `stp_${useId().replace(/\W/g, "")}`;
    const ref = useRef(null);
    const [landed, setLanded] = useState(false);

    useEffect(() => {
        if (landed || !ref.current) return;
        if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }
        const io = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                setLanded(true);
                io.disconnect();
            }
        }, { threshold: 0.2 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, [landed]);

    return (
        <div className={`stp-wrap ${className}`}>
            <style href="rubber-stamp" precedence="medium">{css}</style>
            <svg className="stp-defs" aria-hidden="true" focusable="false">
                <defs>
                    <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="3" seed="7" result="noise" />
                        <feComponentTransfer in="noise" result="mask">
                            <feFuncA type="discrete" tableValues="0 0 0.2 0.8 1 1 1 1 1 1" />
                        </feComponentTransfer>
                        <feComposite in="SourceGraphic" in2="mask" operator="in" />
                    </filter>
                </defs>
            </svg>
            <span
                ref={ref}
                className="stp-mark"
                data-state={landed ? "landed" : "idle"}
                style={{ "--stp-tilt": `${tilt}deg`, filter: `url(#${filterId})` }}
            >
                <span className="stp-in">
                    <span className="stp-txt">{text}</span>
                    {sub && <span className="stp-sub">{sub}</span>}
                </span>
            </span>
        </div>
    );
}
