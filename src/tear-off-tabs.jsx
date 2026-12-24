"use client";

// Tear-off flyer. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/tear-off-tabs
// Notice-board flyer with tear-off contact strips along the bottom edge and one accessible main link.
import { useEffect, useRef, useState } from "react";

const css = `
.tot-wrap { container-type: inline-size; width: 100%; max-width: 440px; box-sizing: border-box; }
.tot-sheet { box-sizing: border-box; background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); border-bottom: 0; padding: 20px 20px 16px; }
.tot-title { margin: 0 0 8px; font: inherit; font-weight: 700; font-size: 1.15em; }
.tot-body { margin: 0 0 14px; font: inherit; }
.tot-link { display: inline-flex; align-items: center; min-height: 44px; padding: 6px 12px; margin-left: -12px;
    color: var(--ink, #161518); font: 700 16px/1.2 ui-monospace, "Geist Mono", monospace; text-decoration: underline;
    text-underline-offset: 4px; text-decoration-thickness: 1.5px; }
.tot-link:focus-visible { outline: 2px solid var(--accent, #c41d12); outline-offset: 3px; }
.tot-row { display: grid; grid-template-columns: repeat(var(--tot-n, 7), minmax(0, 1fr));
    border-top: 1px dashed color-mix(in srgb, var(--ink, #161518) 42%, transparent); }
.tot-slot { min-height: 112px; display: flex; }
.tot-tab { box-sizing: border-box; width: 100%; min-height: 112px; padding: 12px 4px; display: flex; align-items: center;
    justify-content: center; background: var(--paper, #fdfcf9); color: var(--ink, #161518); text-decoration: none;
    writing-mode: vertical-rl; text-orientation: mixed; font: 600 12px/1.2 ui-monospace, "Geist Mono", monospace;
    letter-spacing: .04em; border-left: 1px dashed color-mix(in srgb, var(--ink, #161518) 38%, transparent);
    border-right: 1px dashed color-mix(in srgb, var(--ink, #161518) 38%, transparent); margin-left: -1px;
    border-bottom: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); transform-origin: top left; }
.tot-slot:first-child .tot-tab { margin-left: 0; border-left: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); }
.tot-slot:last-child .tot-tab { border-right: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); }
@media (prefers-reduced-motion: no-preference) {
    .tot-tab:hover { transform: rotate(-2deg); }
    .tot-tab { transition: transform 140ms ease; }
    .tot-tearing { animation: tot-fall 360ms ease-in forwards; pointer-events: none; }
    @keyframes tot-fall {
        to { transform: translateY(44px) rotate(11deg); opacity: 0; }
    }
}
@container (max-width: 360px) {
    .tot-row { grid-template-columns: repeat(min(var(--tot-n, 7), 5), minmax(0, 1fr)); }
    .tot-slot:nth-child(n + 6) { display: none; }
    .tot-slot:nth-child(5) .tot-tab { border-right: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); }
}
`;

export default function TearOffTabs({ title, children, label, href, count = 7, onTear, className = "" }) {
    const [gone, setGone] = useState(() => new Set([1, 4].filter((i) => i < count)));
    const [tearing, setTearing] = useState(() => new Set());
    const timersRef = useRef([]);

    useEffect(() => () => { timersRef.current.forEach(clearTimeout); }, []);

    function handleTear(index, e) {
        if (gone.has(index) || tearing.has(index)) return;
        const slots = e.currentTarget.parentElement?.parentElement?.querySelectorAll("[data-slot]");
        const visible = slots
            ? Array.from(slots).filter((el) => el.offsetParent !== null).map((el) => Number(el.dataset.slot))
            : Array.from({ length: count }, (_, i) => i);
        const pool = visible.length > 0 ? visible : Array.from({ length: count }, (_, i) => i);
        onTear?.(index);

        const commit = () => {
            setTearing((prev) => { const next = new Set(prev); next.delete(index); return next; });
            setGone((prev) => {
                const next = new Set(prev);
                next.add(index);
                const left = pool.filter((i) => !next.has(i)).length;
                return left < 2 ? new Set() : next;
            });
        };

        const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
            commit();
        } else {
            setTearing((prev) => new Set(prev).add(index));
            timersRef.current.push(setTimeout(commit, 360));
        }
    }

    return (
        <div className={`tot-wrap ${className}`} style={{ "--tot-n": count }}>
            <style href="tear-off-tabs" precedence="medium">{css}</style>
            <article className="tot-sheet">
                {title && <h3 className="tot-title">{title}</h3>}
                {children && <div className="tot-body">{children}</div>}
                <a className="tot-link" href={href}>{label}</a>
            </article>
            <div className="tot-row" aria-hidden="true">
                {Array.from({ length: count }, (_, i) => (
                    <div className="tot-slot" data-slot={i} key={i}>
                        {!gone.has(i) && (
                            <a
                                href={href}
                                tabIndex={-1}
                                className={`tot-tab ${tearing.has(i) ? "tot-tearing" : ""}`}
                                onClick={(e) => handleTear(i, e)}
                            >
                                {label}
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
