"use client";

// Ink theme toggle. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/ink-theme-toggle
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

// Theme toggle where the new theme bleeds in like ink from the button: two circles with fractal-noise edges.
// The theme flips while the screen is covered. With reduced motion it simply flips.
const css = `
.ink-btn { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 18px; border-radius: 999px; cursor: pointer;
    border: 1px solid color-mix(in srgb, currentColor 30%, #0000); background: none; color: inherit;
    font: 500 12px ui-monospace, "Geist Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.ink-btn i { width: 8px; height: 8px; border-radius: 50%; background: var(--accent, #d81f12); }
.ink-wave { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 2147483647; pointer-events: none; transition: opacity .25s; }
.ink-wave circle { transform: scale(0); animation: ink-grow .56s cubic-bezier(.16, 1, .3, 1) forwards; }
.ink-wave circle + circle { animation-delay: .06s; animation-duration: .64s; }
.ink-wave[data-out] { opacity: 0; }
@keyframes ink-grow { to { transform: scale(1); } }
`;

export default function InkThemeToggle({ dark, onChange, darkColor = "#0c0c0e", lightColor = "#f2f0eb", edgeColor = "#ff2e1f", className = "" }) {
    const id = useId().replace(/\W/g, "");
    const [wave, setWave] = useState(null);
    useEffect(() => {
        if (!wave) return;
        const t = [
            setTimeout(() => onChange(wave.dark), 440),
            setTimeout(() => setWave((w) => ({ ...w, out: true })), 750),
            setTimeout(() => setWave(null), 1020),
        ];
        return () => t.forEach(clearTimeout);
    }, [wave?.key]); // eslint-disable-line react-hooks/exhaustive-deps

    const click = (e) => {
        if (wave) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return onChange(!dark);
        const b = e.currentTarget.getBoundingClientRect();           // the button's centre: works for keyboard too
        const x = b.x + b.width / 2, y = b.y + b.height / 2;
        const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 120;
        setWave({ x, y, r, dark: !dark, key: Date.now() });
    };

    return (
        <>
            <style href="ink-theme-toggle" precedence="medium">{css}</style>
            <button type="button" className={`ink-btn ${className}`} onClick={click} aria-pressed={dark} aria-label="Dark theme">
                <i aria-hidden="true" />{dark ? "Light" : "Dark"}
            </button>
            {wave && createPortal(
                <svg className="ink-wave" data-out={wave.out || undefined} aria-hidden="true">
                    <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.014 0.018" numOctaves="3" seed="7" />
                        <feDisplacementMap in="SourceGraphic" scale="110" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <g filter={`url(#${id})`}>
                        {[edgeColor, wave.dark ? darkColor : lightColor].map((fill, i) => (
                            <circle key={i} cx={wave.x} cy={wave.y} r={wave.r} fill={fill} style={{ transformOrigin: `${wave.x}px ${wave.y}px` }} />
                        ))}
                    </g>
                </svg>,
                document.body,
            )}
        </>
    );
}
