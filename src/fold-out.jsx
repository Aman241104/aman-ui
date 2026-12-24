"use client";

// Folded leaflet. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/fold-out
// Folded paper leaflet FAQ using native exclusive <details> elements and alternating zig-zag fold creases.
import { useId } from "react";

const css = `
.fld-wrap { container-type: inline-size; width: 100%; max-width: 560px; box-sizing: border-box; }
.fld-sheet { background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 18%, transparent); }
.fld-item { perspective: 700px; }
.fld-item + .fld-item { border-top: 1px solid color-mix(in srgb, var(--ink, #161518) 22%, transparent); }
.fld-item:nth-child(odd) { box-shadow: inset 0 -10px 10px -10px color-mix(in srgb, var(--ink, #161518) 16%, transparent); }
.fld-item:nth-child(even) { box-shadow: inset 0 10px 10px -10px color-mix(in srgb, var(--ink, #161518) 16%, transparent); }
.fld-q { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 16px;
    min-height: 44px; padding: 14px 18px; cursor: pointer; font: inherit; font-weight: 600; position: relative; }
.fld-q::-webkit-details-marker { display: none; }
.fld-q:focus-visible { outline: 2px solid var(--accent, #c41d12); outline-offset: 3px; z-index: 1; }
.fld-pm { position: relative; flex: none; width: 14px; height: 14px; }
.fld-pm::before, .fld-pm::after { content: ""; position: absolute; background: currentColor; }
.fld-pm::before { left: 0; right: 0; top: 50%; height: 1.5px; margin-top: -0.75px; }
.fld-pm::after { top: 0; bottom: 0; left: 50%; width: 1.5px; margin-left: -0.75px; }
.fld-item[open] .fld-pm::after { transform: scaleY(0); opacity: 0; }
.fld-a { padding: 0 18px 16px; font: inherit; line-height: 1.55;
    color: color-mix(in srgb, var(--ink, #161518) 82%, var(--paper, #fdfcf9)); }
@media (prefers-reduced-motion: no-preference) {
    .fld-sheet { interpolate-size: allow-keywords; }
    .fld-item::details-content { overflow: clip; block-size: 0; opacity: 0; transform-origin: 50% 0;
        transform: rotateX(-70deg);
        transition: block-size 320ms ease, opacity 260ms ease, transform 320ms ease, content-visibility 320ms allow-discrete; }
    .fld-item[open]::details-content { block-size: auto; opacity: 1; transform: rotateX(0deg); }
    @supports not selector(::details-content) {
        .fld-item[open] .fld-a { transform-origin: 50% 0; animation: fld-open 300ms ease both; }
    }
    @keyframes fld-open {
        from { opacity: 0; transform: rotateX(-70deg); }
        to { opacity: 1; transform: rotateX(0deg); }
    }
    .fld-pm::after { transition: transform 220ms ease, opacity 220ms ease; }
}
@container (max-width: 320px) {
    .fld-q { padding: 12px 14px; }
    .fld-a { padding: 0 14px 14px; }
}
`;

export default function FoldOut({ items = [], className = "" }) {
    const group = useId();

    return (
        <div className={`fld-wrap ${className}`}>
            <style href="fold-out" precedence="medium">{css}</style>
            <div className="fld-sheet">
                {items.map((item, i) => (
                    <details className="fld-item" name={group} key={`${i}-${item.q}`}>
                        <summary className="fld-q">
                            <span>{item.q}</span>
                            <span className="fld-pm" aria-hidden="true" />
                        </summary>
                        <div className="fld-a">{item.a}</div>
                    </details>
                ))}
            </div>
        </div>
    );
}
