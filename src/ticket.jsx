"use client";

// Ticket stub. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/ticket

// Admission ticket: a torn-off stub, punched notches and a barcode made from the code (same code, same bars).
// The notches are real holes (CSS mask), so it sits on any background. Stacks on narrow containers.
const css = `
.tkt-wrap { container-type: inline-size; width: 100%; max-width: 560px; filter: drop-shadow(0 14px 18px rgb(0 0 0 / .22)); }
.tkt { --cut: 34%; display: grid; grid-template-columns: minmax(0, 1fr) var(--cut); background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    font: 500 11px/1.5 ui-monospace, "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; border-radius: 10px;
    mask: radial-gradient(circle at calc(100% - var(--cut)) 0, #0000 11px, #000 11.5px) top / 100% 51% no-repeat,
          radial-gradient(circle at calc(100% - var(--cut)) 100%, #0000 11px, #000 11.5px) bottom / 100% 51% no-repeat; }
.tkt-main, .tkt-stub { padding: 22px; }
.tkt-stub { border-left: 2px dashed color-mix(in srgb, currentColor 35%, #0000); display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
.tkt h3 { margin: 6px 0 18px; font: 800 clamp(24px, 8cqw, 40px)/.95 var(--tkt-display, system-ui), sans-serif; letter-spacing: -.02em; }
.tkt dl { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 0; }
.tkt dt { opacity: .62; }
.tkt dd { margin: 0; font-weight: 700; }
.tkt b.tkt-no { color: var(--accent, #c41d12); }
.tkt svg { display: block; width: 100%; height: 36px; flex: none; fill: currentColor; }
@container (max-width: 420px) {
    .tkt { grid-template-columns: minmax(0, 1fr); --stub: 136px; grid-template-rows: auto var(--stub);
        mask: radial-gradient(circle at 0 calc(100% - var(--stub)), #0000 11px, #000 11.5px) left / 51% 100% no-repeat,
              radial-gradient(circle at 100% calc(100% - var(--stub)), #0000 11px, #000 11.5px) right / 51% 100% no-repeat; }
    .tkt-stub { border-left: 0; border-top: 2px dashed color-mix(in srgb, currentColor 35%, #0000); }
    .tkt svg { max-width: 220px; }
}
`;

function bars(value) {
    let h = 2166136261, x = 0;
    for (const c of value) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const out = [];
    for (let i = 0; i < 39; i++) {
        h = Math.imul(h ^ (h >>> 13), 1274126177);
        const w = 1 + ((h >>> 0) % 3);
        if (i % 2 === 0) out.push(<rect key={i} x={x} width={w} height="24" />);
        x += w + 1;
    }
    return { out, width: x };
}

export default function Ticket({ title, kicker, details = [], code, stub = "Admit one", className = "" }) {
    const { out, width } = bars(code);
    return (
        <div className={`tkt-wrap ${className}`}>
            <style href="ticket" precedence="medium">{css}</style>
            <article className="tkt">
                <div className="tkt-main">
                    {kicker && <span>{kicker}</span>}
                    <h3>{title}</h3>
                    <dl>{details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </div>
                <div className="tkt-stub">
                    <span>{stub}</span>
                    <svg viewBox={`0 0 ${width} 24`} preserveAspectRatio="none" aria-hidden="true">{out}</svg>
                    <b className="tkt-no">No. {code}</b>
                </div>
            </article>
        </div>
    );
}
