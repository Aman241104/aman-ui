"use client";

// Copy button. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/copy-button
import { useEffect, useRef, useState } from "react";

// Copy an email, a command or a key. Says so when it worked, and still works where the Clipboard API is blocked.
const css = `
.cpy { display: inline-flex; align-items: center; justify-content: space-between; gap: 16px; max-width: 100%; min-height: 48px; padding: 0 10px 0 18px;
    border: 1px solid color-mix(in srgb, currentColor 28%, #0000); border-radius: 999px; background: none; color: inherit; cursor: pointer;
    font: 500 15px system-ui, sans-serif; text-align: left; }
.cpy:active { scale: .98; }
.cpy-v { overflow-wrap: anywhere; }
.cpy-tag { flex: none; min-width: 8ch; padding: 7px 12px; border-radius: 999px; text-align: center; background: color-mix(in srgb, currentColor 10%, #0000);
    font: 500 11px ui-monospace, "Geist Mono", monospace; letter-spacing: .08em; text-transform: uppercase; }
.cpy[data-state="copied"] .cpy-tag { background: var(--accent, #c41d12); color: #fff; }
`;

async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* http, old WebView, denied */ }
    const t = Object.assign(document.createElement("textarea"), { value: text, readOnly: true });
    t.style.cssText = "position:fixed;opacity:0";
    document.body.append(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
}

export default function CopyButton({ value, children = value, label = "Copy", className = "" }) {
    const [state, setState] = useState("idle");
    const timer = useRef(0);
    useEffect(() => () => clearTimeout(timer.current), []);
    const run = async (e) => {
        const button = e.currentTarget;
        const ok = await copy(value);
        button.focus({ preventScroll: true });     // the fallback moves focus: give it back
        setState(ok ? "copied" : "failed");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 1800);
    };
    const word = state === "copied" ? "Copied" : state === "failed" ? "Failed" : label;
    return (
        <button type="button" className={`cpy ${className}`} data-state={state} onClick={run}>
            <style href="copy-button" precedence="medium">{css}</style>
            <span className="cpy-v">{children}</span>
            <span className="cpy-tag" role="status">{word}</span>
        </button>
    );
}
