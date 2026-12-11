import { roles, site } from "@/lib/site";

type Day = { date: string; count: number; level: number };
const DAY = 864e5;

async function load(): Promise<{ total: number; days: Day[] } | null> {
  try {
    const user = site.github.split("/").pop();
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, { next: { revalidate: 86400 } });
    if (!res.ok) return null;
    const j = await res.json();
    return { total: j.total.lastYear, days: j.contributions };
  } catch {
    return null;
  }
}

// GitHub contributions for the last year, with my roles drawn as lanes on the same time axis.
export default async function ContribGraph() {
  const data = await load();
  const end = data ? new Date(data.days[data.days.length - 1].date) : new Date();
  const days = data?.days ?? [];
  // Grid starts on the Sunday on or before the first day, 53 week columns.
  const first = days.length ? new Date(days[0].date) : new Date(end.getTime() - 364 * DAY);
  const start = new Date(first.getTime() - first.getUTCDay() * DAY);
  const pad = first.getUTCDay();
  const COLS = 53;
  const wk = (d: Date) => Math.max(0, Math.floor((d.getTime() - start.getTime()) / DAY / 7));
  const pct = (w: number) => (Math.min(w, COLS) / COLS) * 100;

  const months = [];
  for (let k = 1; k <= 12; k++) {
    const d = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + k, 1));
    if (d > end) break;
    months.push({ t: d.toLocaleString("en", { month: "short", timeZone: "UTC" }), x: pct(wk(d)) });
  }
  const lanes = roles.map((r) => {
    const from = new Date(Math.max(new Date(r.from).getTime(), start.getTime()));
    const to = r.to ? new Date(r.to) : end;
    return { t: r.org, x: pct(wk(from)), w: pct(wk(to) - wk(from) + 1) };
  });

  return (
    <div className="scroll">
      <div className="graph mono">
        <div className="months" aria-hidden="true">
          {months.map((m) => <span key={m.t} style={{ left: `${m.x}%` }}>{m.t}</span>)}
        </div>
        <div className="cells" role="img" aria-label={data ? `${data.total} GitHub contributions in the last year, with my roles shown below on the same timeline` : "GitHub contributions over the last year"}>
          {Array.from({ length: pad }, (_, i) => <span key={`p${i}`} />)}
          {days.map((d, i) => (
            <span key={d.date} title={`${d.count} on ${d.date}`} style={{ background: i === days.length - 1 ? "var(--accent)" : `var(--g${d.level})` }} />
          ))}
        </div>
        <div className="lanes">
          {lanes.map((l) => (
            <div key={l.t} className="lane"><span style={{ left: `${l.x}%`, width: `calc(${l.w}% - 3px)` }}>{l.t}</span></div>
          ))}
        </div>
        <div className="graph-foot">
          <span>{data ? `${data.total.toLocaleString("en")} contributions in the last year` : "Contributions unavailable right now"}</span>
          <span className="today"><span style={{ width: 12, height: 12, background: "var(--accent)" }} />today</span>
        </div>
      </div>
    </div>
  );
}
