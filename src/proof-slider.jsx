"use client";

// Proof slider. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/proof-slider
// Press-proof before/after comparator framed with printer's crop marks and driven by a native range input.
import { useState } from "react";

const css = `
.prf-wrap { container-type: inline-size; width: 100%; box-sizing: border-box; }
.prf-stage { position: relative; padding: 14px; box-sizing: border-box; color: var(--ink, #161518); }
.prf-mark { position: absolute; width: 14px; height: 14px; pointer-events: none; }
.prf-mark::before, .prf-mark::after { content: ""; position: absolute;
    background: color-mix(in srgb, var(--ink, #161518) 65%, transparent); }
.prf-mark::before { width: 10px; height: 1px; }
.prf-mark::after { width: 1px; height: 10px; }
.prf-tl { top: 0; left: 0; } .prf-tl::before { left: 0; bottom: -1px; } .prf-tl::after { right: -1px; top: 0; }
.prf-tr { top: 0; right: 0; } .prf-tr::before { right: 0; bottom: -1px; } .prf-tr::after { left: -1px; top: 0; }
.prf-bl { bottom: 0; left: 0; } .prf-bl::before { left: 0; top: -1px; } .prf-bl::after { right: -1px; bottom: 0; }
.prf-br { bottom: 0; right: 0; } .prf-br::before { right: 0; top: -1px; } .prf-br::after { left: -1px; bottom: 0; }
.prf-frame { position: relative; background: var(--paper, #fdfcf9);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); }
.prf-media { display: grid; overflow: hidden; }
.prf-layer { grid-area: 1 / 1; min-width: 0; min-height: 44px; }
.prf-layer > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.prf-before { clip-path: inset(0 calc(100% - var(--prf-pos, 50%)) 0 0); z-index: 1; }
.prf-range { position: absolute; inset: 0; z-index: 3; width: 100%; height: 100%; margin: 0; opacity: 0;
    cursor: ew-resize; touch-action: pan-y; appearance: none; }
.prf-range::-webkit-slider-thumb { appearance: none; width: 2px; height: 100%; }
.prf-range::-moz-range-thumb { width: 2px; height: 100%; border: 0; }
.prf-rail { position: absolute; top: 0; bottom: 0; left: var(--prf-pos, 50%); z-index: 2; pointer-events: none;
    transform: translateX(-50%); display: flex; align-items: center; justify-content: center; }
.prf-line { position: absolute; inset: 0 auto; width: 2px; background: var(--paper, #fdfcf9);
    box-shadow: 0 0 0 1px var(--ink, #161518); }
.prf-knob { position: relative; width: 26px; height: 26px; display: grid; place-items: center;
    background: var(--paper, #fdfcf9); color: var(--ink, #161518); border: 1.5px solid var(--ink, #161518);
    font: 700 12px/1 ui-monospace, "Geist Mono", monospace; }
.prf-range:focus-visible ~ .prf-rail .prf-knob { outline: 2px solid var(--accent, #c41d12); outline-offset: 3px; }
.prf-tag { position: absolute; bottom: 10px; z-index: 2; pointer-events: none; padding: 3px 7px;
    background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 28%, transparent);
    font: 600 12px/1.2 ui-monospace, "Geist Mono", monospace; }
.prf-tag-l { left: 10px; }
.prf-tag-r { right: 10px; }
.prf-tag[data-hide="true"] { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
    .prf-tag { transition: opacity 180ms ease; }
}
@container (max-width: 320px) { .prf-stage { padding: 11px; } .prf-mark { width: 11px; height: 11px; } }
`;

export default function ProofSlider({
    before,
    after,
    beforeLabel = "Before",
    afterLabel = "After",
    start = 50,
    label = "Compare before and after",
    className = "",
}) {
    const [pos, setPos] = useState(() => Math.min(100, Math.max(0, Number(start) || 0)));

    return (
        <div className={`prf-wrap ${className}`}>
            <style href="proof-slider" precedence="medium">{css}</style>
            <div className="prf-stage">
                <span className="prf-mark prf-tl" aria-hidden="true" />
                <span className="prf-mark prf-tr" aria-hidden="true" />
                <span className="prf-mark prf-bl" aria-hidden="true" />
                <span className="prf-mark prf-br" aria-hidden="true" />
                <div className="prf-frame" style={{ "--prf-pos": `${pos}%` }}>
                    <div className="prf-media">
                        <div className="prf-layer prf-after">{after}</div>
                        <div className="prf-layer prf-before">{before}</div>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={100}
                        value={pos}
                        onChange={(e) => setPos(Number(e.target.value))}
                        aria-label={label}
                        aria-valuetext={`${pos}% ${beforeLabel.toLowerCase()}`}
                        className="prf-range"
                    />
                    <div className="prf-rail" aria-hidden="true">
                        <span className="prf-line" />
                        <span className="prf-knob">‖</span>
                    </div>
                    <span className="prf-tag prf-tag-l" data-hide={pos < 15} aria-hidden="true">{beforeLabel}</span>
                    <span className="prf-tag prf-tag-r" data-hide={100 - pos < 15} aria-hidden="true">{afterLabel}</span>
                </div>
            </div>
        </div>
    );
}
