"use client";

// Swatch fan. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/swatch-fan
// Riveted colour swatch fan built on native radio inputs inside a fieldset, sized in container units.
import { useId, useState } from "react";

const css = `
.swt-wrap { container-type: inline-size; width: 100%; max-width: 460px; box-sizing: border-box;
    color: var(--ink, #161518); }
.swt-set { margin: 0; padding: 0; border: 0; min-width: 0; }
.swt-leg { padding: 0; margin: 0 0 10px; font: 600 12px/1.4 ui-monospace, "Geist Mono", monospace; }
.swt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.swt-stage { --swt-u: min(1cqi, 4.4px); position: relative; height: calc(60 * var(--swt-u)); width: 100%; }
.swt-strip { position: absolute; left: 50%; bottom: calc(2 * var(--swt-u)); width: calc(15 * var(--swt-u));
    min-width: 44px; height: calc(46 * var(--swt-u)); box-sizing: border-box; display: flex; flex-direction: column;
    background: var(--paper, #fdfcf9); color: var(--ink, #161518); cursor: pointer;
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 28%, transparent);
    transform-origin: 50% 88%; transform: translateX(-50%) rotate(var(--swt-a, 0deg)); }
.swt-strip[data-selected="true"] { z-index: 10;
    transform: translateX(-50%) rotate(var(--swt-a, 0deg)) translateY(calc(-7 * var(--swt-u))); }
.swt-strip:has(:focus-visible) { outline: 2px solid var(--accent, #c41d12); outline-offset: 3px; z-index: 15; }
.swt-code { padding: 4px 3px; font: 600 12px/1.15 ui-monospace, "Geist Mono", monospace; text-align: center;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.swt-fill { flex: 1; margin: 0 4px 4px; background: var(--swt-c);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 16%, transparent); }
.swt-foot { height: calc(8 * var(--swt-u)); }
.swt-rivet { position: absolute; left: 50%; bottom: calc(7.5 * var(--swt-u)); width: 10px; height: 10px;
    transform: translate(-50%, 50%); border-radius: 50%; z-index: 20; pointer-events: none;
    background: var(--paper, #fdfcf9); border: 2px solid var(--ink, #161518); }
.swt-out { margin-top: 10px; padding-top: 10px; display: flex; align-items: baseline; justify-content: space-between;
    gap: 10px; flex-wrap: wrap; border-top: 1px solid color-mix(in srgb, var(--ink, #161518) 20%, transparent); }
.swt-name { display: inline-flex; align-items: center; gap: 8px; font: inherit; font-weight: 600; }
.swt-chip { width: 12px; height: 12px; flex: none;
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 30%, transparent); }
.swt-val { font: 600 12px/1.4 ui-monospace, "Geist Mono", monospace; }
@media (prefers-reduced-motion: no-preference) {
    .swt-strip { transition: transform 240ms ease; }
}
`;

export default function SwatchFan({ options = [], name, value, onChange, legend, className = "" }) {
    const autoName = useId();
    const [inner, setInner] = useState(() => options[0]?.value ?? "");
    const current = value !== undefined ? value : inner;
    const groupName = name || autoName;
    const count = options.length;
    const spread = Math.min(112, (count - 1) * 21);
    const chosen = options.find((o) => o.value === current) || options[0];

    function pick(val) {
        if (value === undefined) setInner(val);
        onChange?.(val);
    }

    return (
        <div className={`swt-wrap ${className}`}>
            <style href="swatch-fan" precedence="medium">{css}</style>
            <fieldset className="swt-set">
                <legend className={legend ? "swt-leg" : "swt-sr"}>{legend || "Swatches"}</legend>
                <div className="swt-stage">
                    {options.map((opt, i) => {
                        const angle = count > 1 ? -spread / 2 + (i / (count - 1)) * spread : 0;
                        const selected = opt.value === current;
                        return (
                            <label
                                key={opt.value}
                                className="swt-strip"
                                data-selected={selected}
                                style={{ "--swt-a": `${angle.toFixed(2)}deg`, "--swt-c": opt.color }}
                            >
                                <input
                                    type="radio"
                                    className="swt-sr"
                                    name={groupName}
                                    value={opt.value}
                                    checked={selected}
                                    aria-label={`${opt.label} (${opt.value})`}
                                    onChange={() => pick(opt.value)}
                                />
                                <span className="swt-code" aria-hidden="true">{opt.value}</span>
                                <span className="swt-fill" aria-hidden="true" />
                                <span className="swt-foot" aria-hidden="true" />
                            </label>
                        );
                    })}
                    <span className="swt-rivet" aria-hidden="true" />
                </div>
                {chosen && (
                    <output className="swt-out" aria-live="polite">
                        <span className="swt-name">
                            <span className="swt-chip" style={{ background: chosen.color }} aria-hidden="true" />
                            <span>{chosen.label}</span>
                        </span>
                        <span className="swt-val">{chosen.value}</span>
                    </output>
                )}
            </fieldset>
        </div>
    );
}
