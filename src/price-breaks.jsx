"use client";

// Quantity prices. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/price-breaks
// Quantity price-break schedule with synced number/range controls, live total, and honest break-point hint.
import { useId, useState } from "react";

const css = `
.pbr-wrap { container-type: inline-size; width: 100%; max-width: 440px; box-sizing: border-box; }
.pbr { box-sizing: border-box; padding: 18px 20px; background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 18%, transparent); }
.pbr-ctrl { display: grid; gap: 10px; margin-bottom: 16px; }
.pbr-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.pbr-lbl, .pbr-unit, .pbr-tot-lbl { font: 600 12px/1.4 ui-monospace, "Geist Mono", monospace; }
.pbr-num-box { display: inline-flex; align-items: center; gap: 8px; }
.pbr-num { box-sizing: border-box; width: 96px; min-height: 44px; padding: 6px 8px; color: inherit; background: transparent;
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 32%, transparent); text-align: right;
    font: 600 14px/1.2 ui-monospace, "Geist Mono", monospace; font-variant-numeric: tabular-nums; }
.pbr-rng { width: 100%; min-height: 44px; margin: 0; accent-color: var(--accent, #c41d12); cursor: pointer; }
.pbr-num:focus-visible, .pbr-rng:focus-visible { outline: 2px solid var(--accent, #c41d12); outline-offset: 3px; }
.pbr-tbl { width: 100%; border-collapse: collapse; margin-bottom: 14px;
    font: 400 12px/1.5 ui-monospace, "Geist Mono", monospace; font-variant-numeric: tabular-nums; }
.pbr-tbl th { text-align: left; padding: 6px 0; font-weight: 600;
    border-bottom: 1px solid color-mix(in srgb, var(--ink, #161518) 28%, transparent); }
.pbr-tbl th:last-child, .pbr-tbl td:last-child { text-align: right; }
.pbr-tbl td { padding: 6px 0; border-bottom: 1px dotted color-mix(in srgb, var(--ink, #161518) 26%, transparent); }
.pbr-act td { font-weight: 700; }
.pbr-sq { display: inline-block; width: 6px; height: 6px; margin-right: 7px; background: currentColor; vertical-align: 1px; }
.pbr-tot-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; flex-wrap: wrap;
    padding-top: 10px; border-top: 1px solid color-mix(in srgb, var(--ink, #161518) 28%, transparent); }
.pbr-tot { font: 700 26px/1.15 ui-monospace, "Geist Mono", monospace; font-variant-numeric: tabular-nums; }
.pbr-hint { margin: 10px 0 0; padding: 8px 10px; font: 600 12px/1.45 ui-monospace, "Geist Mono", monospace;
    border-left: 3px solid var(--accent, #c41d12);
    background: color-mix(in srgb, var(--accent, #c41d12) 8%, var(--paper, #fdfcf9)); }
@container (max-width: 320px) { .pbr { padding: 14px; } }
`;

function quote(breaks, qty) {
    const tiers = (breaks || []).slice().sort((a, b) => a[0] - b[0]);
    const q = Math.max(0, Number(qty) || 0);
    if (tiers.length === 0) return { qty: q, index: -1, unitPrice: 0, total: 0, better: null };
    const round = (n) => Math.round(n * 1e6) / 1e6;
    let index = 0;
    for (let i = 0; i < tiers.length; i++) if (q >= tiers[i][0]) index = i;
    const unitPrice = tiers[index][1];
    const total = round(q * unitPrice);
    let better = null;
    const next = tiers[index + 1];
    if (next && next[0] > q) {
        const nextTotal = round(next[0] * next[1]);
        if (nextTotal <= total) better = { qty: next[0], unitPrice: next[1], total: nextTotal, same: nextTotal === total };
    }
    return { qty: q, index, unitPrice, total, better };
}

export default function PriceBreaks({
    breaks = [], min = 1, max, step = 1, start, unit = "copies", currency = "USD", locale = "en-US", className = "",
}) {
    const uid = useId();
    const tiers = breaks.slice().sort((a, b) => a[0] - b[0]);
    const upper = max ?? Math.max(min + step, (tiers[tiers.length - 1]?.[0] || 100) * 2);
    const clamp = (n) => Math.min(upper, Math.max(min, n));
    const [qty, setQty] = useState(() => clamp(start ?? min));
    const [draft, setDraft] = useState(() => String(clamp(start ?? min)));
    const result = quote(tiers, qty);
    const money = new Intl.NumberFormat(locale, { style: "currency", currency });
    const numId = `${uid}-num`, rngId = `${uid}-rng`;

    function handleText(e) {
        const raw = e.target.value;
        setDraft(raw);
        if (raw.trim() !== "" && Number.isFinite(Number(raw))) setQty(clamp(Number(raw)));
    }
    function handleBlur() {
        const n = Number(draft);
        const fixed = draft.trim() === "" || !Number.isFinite(n) ? min : clamp(n);
        setQty(fixed);
        setDraft(String(fixed));
    }
    function handleSlide(e) { const n = Number(e.target.value); setQty(n); setDraft(String(n)); }

    return (
        <div className={`pbr-wrap ${className}`}>
            <style href="price-breaks" precedence="medium">{css}</style>
            <section className="pbr">
                <div className="pbr-ctrl">
                    <div className="pbr-row">
                        <label htmlFor={numId} className="pbr-lbl">Quantity</label>
                        <span className="pbr-num-box">
                            <input id={numId} type="number" className="pbr-num" min={min} max={upper} step={step}
                                value={draft} onChange={handleText} onBlur={handleBlur} />
                            <span className="pbr-unit">{unit}</span>
                        </span>
                    </div>
                    <input id={rngId} type="range" className="pbr-rng" min={min} max={upper} step={step}
                        value={qty} aria-label={`Quantity in ${unit}`} onChange={handleSlide} />
                </div>
                <table className="pbr-tbl">
                    <thead><tr><th>{unit}</th><th>Each</th></tr></thead>
                    <tbody>
                        {tiers.map(([from, price], i) => {
                            const nextFrom = tiers[i + 1]?.[0];
                            const span = nextFrom === undefined ? `${from}+` : nextFrom - 1 === from ? `${from}` : `${from}–${nextFrom - 1}`;
                            const active = i === result.index;
                            return (
                                <tr key={from} className={active ? "pbr-act" : undefined} aria-current={active ? "true" : undefined}>
                                    <td>{active && <span className="pbr-sq" aria-hidden="true" />}{span}</td>
                                    <td>{money.format(price)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                <div className="pbr-tot-row">
                    <span className="pbr-tot-lbl">Total</span>
                    <output htmlFor={`${numId} ${rngId}`} aria-live="polite" className="pbr-tot">{money.format(result.total)}</output>
                </div>
                {result.better && (
                    <p className="pbr-hint">
                        {result.better.same
                            ? `${result.better.qty} cost the same as ${qty}: ${money.format(result.better.total)}`
                            : `${result.better.qty} cost less than ${qty}: ${money.format(result.better.total)}`}
                    </p>
                )}
            </section>
        </div>
    );
}
