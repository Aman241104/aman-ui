"use client";

// Split-flap board. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/split-flap
import { memo, useEffect, useRef } from "react";

// Split-flap board, like a departures hall. Each cell riffles through the drum, then its top half folds down.
// No React state per flip: the riffle is plain DOM writes and one Web Animation.
const DRUM = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·.-:/";
const FOLD = [{ transform: "rotateX(0deg)", visibility: "visible" }, { transform: "rotateX(-90deg)", visibility: "visible" }];

const css = `
.sf { display: inline-flex; flex-wrap: nowrap; gap: .08em; perspective: 8em; }
.sf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.sf-c { position: relative; display: grid; place-items: center; width: .76em; height: 1.34em; border-radius: .08em; overflow: hidden;
    background: var(--sf-cell, #222225); color: var(--sf-ink, #f2efe8); font-weight: 700; font-family: var(--sf-font, ui-monospace, monospace); font-stretch: 75%; line-height: 1; }
.sf-c::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: rgb(0 0 0 / .7); z-index: 2; }
.sf-c > i { position: absolute; inset: 0 0 50%; overflow: hidden; visibility: hidden; transform-origin: 50% 100%; font-style: normal; z-index: 1;
    background: linear-gradient(rgb(255 255 255 / .05), rgb(0 0 0 / .3)) var(--sf-cell, #222225); }
.sf-c > i > b { display: grid; place-items: center; height: 200%; font-weight: inherit; }
.sf-c > b { font-weight: inherit; }
`;

const Cell = memo(function Cell({ ch, delay }) {
    const face = useRef(null), leaf = useRef(null);
    useEffect(() => {
        const f = face.current, l = leaf.current;
        if (f.textContent === ch) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) { f.textContent = ch; return; }
        let flips = 3 + Math.floor(Math.random() * 5), timer;
        const step = () => {
            if (--flips) { f.textContent = DRUM[Math.floor(Math.random() * DRUM.length)]; timer = setTimeout(step, 70); return; }
            l.firstChild.textContent = f.textContent;
            f.textContent = ch;
            l.animate(FOLD, { duration: 150, easing: "cubic-bezier(.5, 0, 1, 1)" });
        };
        timer = setTimeout(step, delay);
        return () => clearTimeout(timer);
    }, [ch, delay]);
    return (
        <span className="sf-c" aria-hidden="true">
            <b ref={face}> </b>
            <i ref={leaf}><b> </b></i>
        </span>
    );
});

export default function SplitFlap({ text, length = text.length, stagger = 40, className = "" }) {
    const cells = [...String(text).toUpperCase().slice(0, length).padEnd(length, " ")];
    return (
        <span className={`sf ${className}`}>
            <style href="split-flap" precedence="medium">{css}</style>
            <span className="sf-sr">{text}</span>
            {cells.map((c, i) => <Cell key={i} ch={c} delay={i * stagger} />)}
        </span>
    );
}
