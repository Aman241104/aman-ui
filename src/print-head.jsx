"use client";

// Print head. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/print-head
import { useEffect, useRef, useState } from "react";

// A printer head stuck to the bottom of long content. It names the section you are reading, counts the lines
// fed and runs its red carriage only while the page moves. Put it last inside the box that holds the sections.
const css = `
.phd { position: sticky; bottom: 0; z-index: 5; container-type: inline-size; display: flex; align-items: center; gap: 12px; height: 38px; padding: 0 16px;
    border-radius: 8px 8px 0 0; background: linear-gradient(#232328, #0b0b0d); color: #9d9990; pointer-events: none;
    box-shadow: 0 1px 0 rgb(255 255 255 / .12) inset, 0 -10px 18px -12px rgb(0 0 0 / .5);
    font: 500 11px ui-monospace, "Geist Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.phd-led { width: 6px; height: 6px; border-radius: 50%; background: #ff2e1f; box-shadow: 0 0 8px 1px rgb(255 46 31 / .6); opacity: .4; }
.phd-job { color: #edeae3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.phd-line { margin-left: auto; font-variant-numeric: tabular-nums; }
.phd-car { position: absolute; top: -1px; left: 16px; width: 56px; height: 2px; background: #ff2e1f; box-shadow: 0 0 10px 1px rgb(255 46 31 / .6); opacity: 0; transition: opacity .3s; }
.phd[data-feeding] .phd-led, .phd[data-feeding] .phd-car { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
    .phd-car { animation: phd-run 1.4s cubic-bezier(.22, 1, .36, 1) infinite alternate paused; }
    .phd[data-feeding] .phd-car { animation-play-state: running; }
    @keyframes phd-run { to { translate: calc(100cqw - 88px) 0; } }
}
`;

export default function PrintHead({ selector = "[data-label]", lineHeight = 22 }) {
    const head = useRef(null);
    const [now, setNow] = useState({ label: "", line: 0 });
    useEffect(() => {
        const box = head.current.parentElement;
        let raf = 0, idle = 0;
        const read = () => {
            raf = 0;
            const h = head.current.getBoundingClientRect(), top = box.getBoundingClientRect();
            const secs = [...box.querySelectorAll(selector)];
            // the section under the middle of what is visible above the head
            const mid = (Math.max(0, top.top) + h.top) / 2;
            const at = secs.findLast((s) => s.getBoundingClientRect().top <= mid) ?? secs[0];
            const line = secs[0] ? Math.max(0, Math.round((h.top - secs[0].getBoundingClientRect().top) / lineHeight)) : 0;
            setNow((p) => (p.line === line && p.label === (at?.dataset.label ?? "") ? p : { label: at?.dataset.label ?? "", line }));
        };
        const onScroll = () => {
            raf ||= requestAnimationFrame(read);
            head.current.setAttribute("data-feeding", "");
            clearTimeout(idle);
            idle = setTimeout(() => head.current?.removeAttribute("data-feeding"), 180);
        };
        addEventListener("scroll", onScroll, { passive: true, capture: true });   // capture: also hears a scrolling parent
        raf = requestAnimationFrame(read);
        return () => { removeEventListener("scroll", onScroll, { capture: true }); cancelAnimationFrame(raf); clearTimeout(idle); };
    }, [selector, lineHeight]);
    return (
        <div ref={head} className="phd" aria-hidden="true">
            <style href="print-head" precedence="medium">{css}</style>
            <i className="phd-car" />
            <span className="phd-led" />
            <span className="phd-job">{now.label}</span>
            <span className="phd-line">{String(now.line).padStart(4, "0")}</span>
        </div>
    );
}
