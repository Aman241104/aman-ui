"use client";

// Leaning wordmark. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/lean-letters
import { useEffect, useRef } from "react";

// A giant wordmark whose letters stand up toward the pointer, wave in on arrival and hop when tapped.
// It is a button: Enter or Space sends a hop along the word.
const css = `
.lean { position: relative; display: block; max-width: 100%; margin: 0; padding: .25em 0 .05em; border: 0; background: none; color: inherit; cursor: pointer; user-select: none; touch-action: manipulation;
    font-size: inherit; font-family: var(--lean-font, system-ui, sans-serif); font-weight: 800; line-height: .9; letter-spacing: -.06em; white-space: nowrap; }
.lean span { display: inline-block; white-space: pre; transform-origin: 50% 100%;
    transform: translateY(calc(var(--lift, 0) * -18%)) rotate(calc(var(--lift, 0) * -4deg)); }
`;

export default function LeanLetters({ text, reach = 220, className = "" }) {
    const ref = useRef(null);
    const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hop = (el, delay = 0) => el.animate(
        [{ translate: "0 0" }, { translate: "0 -24%", rotate: "-5deg", offset: 0.4 }, { translate: "0 0" }],
        { duration: 600, delay, easing: "cubic-bezier(.34, 1.4, .64, 1)" },
    );

    useEffect(() => {
        const el = ref.current;
        if (still()) return;
        const letters = [...el.querySelectorAll("span")], lift = letters.map(() => 0), goal = letters.map(() => 0);
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            letters.forEach((l, i) => l.animate([{ translate: "0 45%", opacity: 0 }, { translate: "0 0", opacity: 1 }],
                { duration: 800, delay: i * 55, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" }));
        }, { threshold: 0.4 });
        io.observe(el);
        let raf = 0;
        const tick = () => {                                  // runs only until every letter has settled
            let moving = false;
            letters.forEach((l, i) => {
                const d = goal[i] - lift[i];
                if (Math.abs(d) > 0.002) { lift[i] += d * 0.14; moving = true; l.style.setProperty("--lift", lift[i].toFixed(3)); }
            });
            raf = moving ? requestAnimationFrame(tick) : 0;
        };
        const aim = (x, y) => {
            const r = el.getBoundingClientRect(), cy = r.top + r.height / 2;
            letters.forEach((l, i) => {
                const cx = r.left + l.offsetLeft + l.offsetWidth / 2;     // offsets ignore transforms: no feedback loop
                goal[i] = Math.max(0, 1 - Math.hypot(x - cx, (y - cy) * 1.6) / reach);
            });
            raf ||= requestAnimationFrame(tick);
        };
        const move = (e) => e.pointerType === "mouse" && aim(e.clientX, e.clientY);
        addEventListener("pointermove", move, { passive: true });
        return () => { io.disconnect(); removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
    }, [text, reach]);

    const click = (e) => {
        if (still()) return;
        const letters = [...ref.current.querySelectorAll("span")];
        const hit = e.detail && e.target.closest("span");     // e.detail is 0 for keyboard
        if (hit) hop(hit); else letters.forEach((l, i) => hop(l, i * 50));
    };

    return (
        <button ref={ref} type="button" className={`lean ${className}`} onClick={click} aria-label={text}>
            <style href="lean-letters" precedence="medium">{css}</style>
            {[...text].map((c, i) => <span key={i} aria-hidden="true">{c}</span>)}
        </button>
    );
}
