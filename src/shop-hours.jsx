"use client";

// Opening hours. MIT License, copyright (c) 2026 Aman Patel. https://aman-patel.me/components/shop-hours
// Shop opening hours computed in the shop's own time zone, printed as a week ledger with dotted leaders.
import { useSyncExternalStore } from "react";

const css = `
.hrs-wrap { container-type: inline-size; width: 100%; max-width: 420px; box-sizing: border-box; }
.hrs { box-sizing: border-box; padding: 18px 20px; background: var(--paper, #fdfcf9); color: var(--ink, #161518);
    border: 1px solid color-mix(in srgb, var(--ink, #161518) 18%, transparent); }
.hrs-head { margin: 0 0 14px; padding-bottom: 12px; display: flex; align-items: baseline; gap: 8px; font: inherit;
    font-weight: 700; border-bottom: 1px solid color-mix(in srgb, var(--ink, #161518) 22%, transparent); }
.hrs-dot { flex: none; width: 8px; height: 8px; background: currentColor; transform: translateY(-1px); }
.hrs-open .hrs-dot { background: var(--accent, #c41d12); }
.hrs-tbl { width: 100%; border-collapse: collapse; }
.hrs-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.hrs-tbl th, .hrs-tbl td { padding: 5px 0; font-weight: 400; vertical-align: baseline; }
.hrs-tbl th { text-align: left; white-space: nowrap; padding-right: 8px; }
.hrs-lead { width: 100%; min-width: 10px; position: relative; }
.hrs-lead::after { content: ""; position: absolute; left: 0; right: 0; top: 1.35em;
    border-bottom: 1px dotted color-mix(in srgb, currentColor 42%, transparent); }
.hrs-tbl .hrs-val { text-align: right; padding-left: 8px; font: 400 12px/1.45 ui-monospace, "Geist Mono", monospace;
    font-variant-numeric: tabular-nums; }
.hrs-rng { white-space: nowrap; display: block; }
.hrs-today th, .hrs-today td { font-weight: 700; }
.hrs-sq { display: inline-block; width: 6px; height: 6px; margin-right: 7px; background: currentColor; vertical-align: 1px; }
@container (max-width: 320px) {
    .hrs { padding: 14px; }
}
`;

function status(hours, closed, date, timeZone) {
    const keys = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const d = date instanceof Date ? date : new Date(date);
    const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone, weekday: "short", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    });
    const p = Object.fromEntries(fmt.formatToParts(d).map((x) => [x.type, x.value]));
    const todayIdx = keys.indexOf(p.weekday.toLowerCase().slice(0, 3));
    const today = keys[todayIdx];
    const nowMin = (Number(p.hour) % 24) * 60 + Number(p.minute);
    const baseUtc = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day));
    const isoFor = (off) => new Date(baseUtc + off * 86400000).toISOString().slice(0, 10);
    const idxFor = (off) => ((todayIdx + off) % 7 + 7) % 7;
    const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
    const closedSet = new Set(closed || []);
    const rangesFor = (off) => closedSet.has(isoFor(off))
        ? []
        : ((hours && hours[keys[idxFor(off)]]) || []).slice().sort((a, b) => toMin(a[0]) - toMin(b[0]));
    const hasAny = keys.some((k) => Array.isArray(hours?.[k]) && hours[k].length > 0);
    if (!hasAny) return { open: false, label: "Closed", today };
    if (!closedSet.has(isoFor(0))) {
        for (const [s, e] of rangesFor(-1)) {
            if (toMin(e) <= toMin(s) && nowMin < toMin(e)) return { open: true, label: `Open now, until ${e}`, today };
        }
        const todayRanges = rangesFor(0);
        for (const [s, e] of todayRanges) {
            const sm = toMin(s), em = toMin(e);
            if ((em > sm && nowMin >= sm && nowMin < em) || (em <= sm && nowMin >= sm)) {
                return { open: true, label: `Open now, until ${e}`, today };
            }
        }
        const nextToday = todayRanges.find(([s]) => toMin(s) > nowMin);
        if (nextToday) return { open: false, label: `Closed, opens ${nextToday[0]}`, today };
    }
    const limit = Math.min(370, (closedSet.size + 1) * 7);
    for (let off = 1; off <= limit; off++) {
        const rs = rangesFor(off);
        if (rs.length > 0) return { open: false, label: `Closed, opens ${names[idxFor(off)]} ${rs[0][0]}`, today };
    }
    return { open: false, label: "Closed", today };
}

const DAYS = [
    ["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"], ["thu", "Thursday"],
    ["fri", "Friday"], ["sat", "Saturday"], ["sun", "Sunday"],
];

const everyHalfMinute = (tick) => {
    const id = setInterval(tick, 5000);      // React only redraws when the half minute changed
    return () => clearInterval(id);
};

export default function ShopHours({ hours, timeZone, closed = [], className = "" }) {
    const now = useSyncExternalStore(everyHalfMinute, () => Math.floor(Date.now() / 30000), () => 0);   // 0 on the server: the clock starts in the browser
    const info = now ? status(hours, closed, new Date(now * 30000), timeZone) : { label: "Opening hours" };

    return (
        <div className={`hrs-wrap ${className}`}>
            <style href="shop-hours" precedence="medium">{css}</style>
            <section className={`hrs ${info.open ? "hrs-open" : ""}`}>
                <p className="hrs-head" aria-live="polite">
                    <span className="hrs-dot" aria-hidden="true" />
                    <span>{info.label}</span>
                </p>
                <table className="hrs-tbl">
                    <caption className="hrs-sr">Weekly opening hours</caption>
                    <tbody>
                        {DAYS.map(([key, name]) => {
                            const ranges = hours?.[key] || [];
                            const isToday = info.today === key;
                            return (
                                <tr key={key} className={isToday ? "hrs-today" : undefined} aria-current={isToday ? "date" : undefined}>
                                    <th scope="row">{isToday && <span className="hrs-sq" aria-hidden="true" />}{name}</th>
                                    <td className="hrs-lead" aria-hidden="true" />
                                    <td className="hrs-val">
                                        {ranges.length === 0 ? "Closed" : ranges.map(([s, e]) => (
                                            <span className="hrs-rng" key={`${s}-${e}`}>
                                                {s}–{e}
                                            </span>
                                        ))}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
