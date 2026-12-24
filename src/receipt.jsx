"use client";

// Thermal receipt. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/receipt

// Thermal-paper receipt with torn zig-zag edges. It feeds out of the printer in steps, like a real thermal head.
// The teeth are a CSS mask, so they cut through to whatever is behind.
const css = `
.rcp-wrap { filter: drop-shadow(0 14px 18px rgb(0 0 0 / .22)); width: 100%; max-width: 320px; }
.rcp { box-sizing: border-box; padding: 26px 22px 28px; background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    font: 500 12px/1.5 ui-monospace, "Geist Mono", monospace; letter-spacing: .04em; text-transform: uppercase;
    mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) bottom / 12px 51% repeat-x,
          conic-gradient(from 135deg at top, #0000, #000 1deg 89deg, #0000 90deg) top / 12px 51% repeat-x; }
.rcp h3 { margin: 0 0 12px; padding-bottom: 12px; font: inherit; font-weight: 700; text-align: center; border-bottom: 1px dashed currentColor; }
.rcp dl { margin: 0; }
.rcp dl > div { display: flex; align-items: baseline; gap: 6px; }
.rcp dt { overflow-wrap: anywhere; }
.rcp dl > div::before { content: ""; order: 1; flex: 1; min-width: 12px; border-bottom: 2px dotted currentColor; opacity: .35; }
.rcp dd { order: 2; margin: 0; white-space: nowrap; font-variant-numeric: tabular-nums; }
.rcp .rcp-total { margin-top: 10px; padding-top: 10px; border-top: 1px dashed currentColor; font-weight: 700; font-size: 15px; }
.rcp p { margin: 14px 0 0; text-align: center; }
@media (prefers-reduced-motion: no-preference) {
    .rcp-wrap { animation: rcp-feed var(--rcp-ms, 1100ms) steps(22) backwards; }   /* backwards only: a clip left on would cut the shadow */
    @keyframes rcp-feed { from { clip-path: inset(-60px -60px 100% -60px); } to { clip-path: inset(-60px -60px -60px -60px); } }
}
`;

export default function Receipt({ title, lines, total, footer, className = "" }) {
    return (
        <div className={`rcp-wrap ${className}`}>
            <style href="receipt" precedence="medium">{css}</style>
            <article className="rcp">
                <h3>{title}</h3>
                <dl>
                    {lines.map(([name, amount]) => <div key={name}><dt>{name}</dt><dd>{amount}</dd></div>)}
                    {total && <div className="rcp-total"><dt>Total</dt><dd>{total}</dd></div>}
                </dl>
                {footer && <p>{footer}</p>}
            </article>
        </div>
    );
}
