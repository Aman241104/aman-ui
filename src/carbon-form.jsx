"use client";

// Carbon-copy form. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/carbon-form
// Two-part job ticket pad: submitting lifts away the ruled top sheet to reveal the yellow carbon copy underneath.
import { useEffect, useId, useRef, useState } from "react";

const css = `
.crb-wrap { container-type: inline-size; width: 100%; max-width: 460px; box-sizing: border-box; }
.crb-pad { display: grid; padding: 0 10px 10px 0; }
.crb-sheet { grid-area: 1 / 1; box-sizing: border-box; padding: 18px 20px; min-width: 0;
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 22%, transparent); }
.crb-top { position: relative; z-index: 2; background: var(--paper, #fdfcf9); color: var(--ink, #161518); }
.crb-copy { position: relative; z-index: 1; transform: translate(10px, 10px);
    background: color-mix(in srgb, var(--paper, #fdfcf9) 88%, #e6c645);
    color: color-mix(in srgb, var(--ink, #161518) 62%, #5248d8);
    text-shadow: 0.4px 0.5px 0.6px color-mix(in srgb, currentColor 35%, transparent); }
.crb-gone { opacity: 0; pointer-events: none; visibility: hidden; }
.crb-hdr { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 0 0 14px;
    padding-bottom: 10px; font: inherit; font-weight: 700;
    border-bottom: 1px solid color-mix(in srgb, currentColor 28%, transparent); }
.crb-hdr h3 { margin: 0; font: inherit; }
.crb-hdr:focus-visible, .crb-ctl:focus-visible, .crb-btn:focus-visible { outline: 2px solid var(--accent, #c41d12); outline-offset: 3px; }
.crb-num { font: 600 12px/1.3 ui-monospace, "Geist Mono", monospace; white-space: nowrap; }
.crb-row { margin-bottom: 12px; }
.crb-row label { display: block; font: 600 12px/1.4 ui-monospace, "Geist Mono", monospace; margin-bottom: 2px; }
.crb-ctl { box-sizing: border-box; width: 100%; min-height: 44px; padding: 8px 2px; font: inherit; color: inherit;
    background: transparent; border: 0; border-bottom: 1px solid color-mix(in srgb, var(--ink, #161518) 32%, transparent); border-radius: 0; }
.crb-ctl option { background: var(--paper, #fdfcf9); color: var(--ink, #161518); }
.crb-err { margin: 0 0 12px; padding: 8px 10px; font: 600 12px/1.4 ui-monospace, "Geist Mono", monospace;
    border-left: 3px solid var(--accent, #c41d12); color: var(--ink, #161518);
    background: color-mix(in srgb, var(--accent, #c41d12) 10%, var(--paper, #fdfcf9)); }
.crb-btn { min-height: 44px; padding: 10px 18px; font: 600 13px/1.2 ui-monospace, "Geist Mono", monospace;
    color: var(--paper, #fdfcf9); background: var(--ink, #161518); border: 1px solid var(--ink, #161518); cursor: pointer; }
.crb-btn:disabled { opacity: .6; cursor: wait; }
.crb-copy .crb-btn { margin-top: 14px; color: inherit; background: transparent; border-color: currentColor; text-shadow: none; }
.crb-dl { margin: 0; }
.crb-dl > div { display: flex; flex-wrap: wrap; gap: 4px 10px; padding: 7px 0;
    border-bottom: 1px dashed color-mix(in srgb, currentColor 32%, transparent); }
.crb-dl dt { font: 600 12px/1.4 ui-monospace, "Geist Mono", monospace; min-width: 96px; }
.crb-dl dd { margin: 0; font: inherit; overflow-wrap: anywhere; }
@media (prefers-reduced-motion: no-preference) {
    .crb-top { transition: transform 340ms ease-out, opacity 300ms ease-out; }
    .crb-gone { transform: translateY(-28px); transition: transform 340ms ease-out, opacity 300ms ease-out, visibility 0s 340ms; }
}
@container (max-width: 320px) { .crb-sheet { padding: 14px; } }
`;

export default function CarbonForm({ fields = [], title, number, submitLabel = "Send", onSubmit, className = "" }) {
    const uid = useId();
    const formRef = useRef(null), copyRef = useRef(null), wasSentRef = useRef(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [sent, setSent] = useState(null);

    useEffect(() => {
        if (sent) { wasSentRef.current = true; copyRef.current?.focus(); }
        else if (wasSentRef.current) { wasSentRef.current = false; formRef.current?.querySelector("input,textarea,select")?.focus(); }
    }, [sent]);

    async function handleSubmit(e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        setSending(true);
        setError("");
        try {
            if (onSubmit) await onSubmit(data);
            setSent(data);
        } catch (err) {
            setError(`Not sent. ${err?.message || "Please try again."}`);
        } finally {
            setSending(false);
        }
    }

    function handleReset() { formRef.current?.reset(); setError(""); setSent(null); }

    return (
        <div className={`crb-wrap ${className}`}>
            <style href="carbon-form" precedence="medium">{css}</style>
            <div className="crb-pad">
                <section className="crb-sheet crb-copy" aria-hidden={!sent} inert={!sent || undefined}>
                    <h3 ref={copyRef} tabIndex={-1} role="status" className="crb-hdr">
                        <span>Your copy</span>{number && <span className="crb-num">{number}</span>}
                    </h3>
                    <dl className="crb-dl">
                        {fields.map((f) => <div key={f.name}><dt>{f.label}</dt><dd>{sent?.[f.name] || "—"}</dd></div>)}
                    </dl>
                    <button type="button" className="crb-btn" onClick={handleReset}>Write another</button>
                </section>
                <form ref={formRef} className={`crb-sheet crb-top ${sent ? "crb-gone" : ""}`}
                    onSubmit={handleSubmit} aria-hidden={Boolean(sent)} inert={Boolean(sent) || undefined}>
                    {(title || number) && (
                        <div className="crb-hdr">{title && <h3>{title}</h3>}{number && <span className="crb-num">{number}</span>}</div>
                    )}
                    {fields.map((f) => {
                        const id = `${uid}-${f.name}`, type = f.type || "text";
                        return (
                            <div className="crb-row" key={f.name}>
                                <label htmlFor={id}>{f.label}</label>
                                {type === "textarea" ? (
                                    <textarea id={id} name={f.name} className="crb-ctl" rows={3}
                                        required={f.required} placeholder={f.placeholder} autoComplete={f.autoComplete} />
                                ) : type === "select" ? (
                                    <select id={id} name={f.name} className="crb-ctl" required={f.required} autoComplete={f.autoComplete}>
                                        {(f.options || []).map((o) => {
                                            const v = typeof o === "string" ? o : o.value, t = typeof o === "string" ? o : o.label;
                                            return <option key={v} value={v}>{t}</option>;
                                        })}
                                    </select>
                                ) : (
                                    <input id={id} name={f.name} type={type} className="crb-ctl"
                                        required={f.required} placeholder={f.placeholder} autoComplete={f.autoComplete} />
                                )}
                            </div>
                        );
                    })}
                    {error && <p className="crb-err" role="alert">{error}</p>}
                    <button type="submit" className="crb-btn" disabled={sending}>{sending ? "Sending" : submitLabel}</button>
                </form>
            </div>
        </div>
    );
}
