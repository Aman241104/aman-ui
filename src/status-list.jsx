"use client";

// Status list. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/status-list

// A list of services with a live dot, the response time and a quiet latency bar. You do the checking;
// pass ms: a number when it answered, null when it did not, leave it out while you are still asking.
const css = `
.stl { list-style: none; margin: 0; padding: 0; width: 100%; container-type: inline-size; font: 400 15px/1.4 system-ui, sans-serif; }
.stl li { border-top: 1px solid color-mix(in srgb, currentColor 16%, #0000); }
.stl a, .stl .stl-row { position: relative; display: grid; grid-template-columns: 10px minmax(0, 1fr) minmax(0, 1fr) 11ch; align-items: center; gap: 14px; min-height: 48px; color: inherit; text-decoration: none; }
.stl a:hover .stl-name { text-decoration: underline; text-underline-offset: 4px; }
.stl .stl-row::after, .stl a::after { content: ""; position: absolute; left: 0; bottom: -1px; height: 1px; width: 100%; background: currentColor; opacity: .5;
    transform: scaleX(var(--lat, 0)); transform-origin: left; transition: transform .8s cubic-bezier(.22, 1, .36, 1); }
.stl i { width: 8px; height: 8px; border-radius: 50%; background: color-mix(in srgb, currentColor 30%, #0000); }
.stl [data-state="up"] i { background: #22a55c; box-shadow: 0 0 0 3px rgb(34 165 92 / .2); }
.stl [data-state="down"] i { background: var(--accent, #d81f12); border-radius: 1px; }
.stl-name { font-weight: 600; }
.stl-host, .stl-ms { font: 400 12px ui-monospace, "Geist Mono", monospace; opacity: .7; overflow-wrap: anywhere; }
.stl-ms { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.stl [data-state="wait"] i { animation: stl-wait 1s ease-in-out infinite alternate; }
@keyframes stl-wait { to { opacity: .25; } }
@container (max-width: 400px) {
    .stl a, .stl .stl-row { grid-template-columns: 10px minmax(0, 1fr) auto; }
    .stl-host { display: none; }
}
@media (prefers-reduced-motion: reduce) { .stl i { animation: none !important; } .stl a::after, .stl .stl-row::after { transition: none; } }
`;

export default function StatusList({ items, slow = 900, className = "" }) {
    return (
        <ul className={`stl ${className}`}>
            <style href="status-list" precedence="medium">{css}</style>
            {items.map(({ name, host, href, ms }) => {
                const state = ms === undefined ? "wait" : ms === null ? "down" : "up";
                const Row = href ? "a" : "div";
                return (
                    <li key={name}>
                        <Row className={href ? undefined : "stl-row"} href={href} data-state={state} style={{ "--lat": state === "up" ? Math.min(1, Math.max(0.06, ms / slow)) : 0 }}>
                            <i aria-hidden="true" />
                            <span className="stl-name">{name}</span>
                            <span className="stl-host">{host}</span>
                            <span className="stl-ms">{state === "wait" ? "checking" : state === "down" ? "no answer" : `up · ${ms} ms`}</span>
                        </Row>
                    </li>
                );
            })}
        </ul>
    );
}
