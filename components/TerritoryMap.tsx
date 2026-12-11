// Dot-grid "territory" map: where my time goes. Pure render, no client JS.
const W = 26, H = 18;
const regions = [
  { k: "d", cx: 15, cy: 9, rx: 5.2, ry: 4.2 },
  { k: "h", cx: 8.5, cy: 4, rx: 3.6, ry: 2.8 },
  { k: "l", cx: 20.5, cy: 4, rx: 4.4, ry: 3.4 },
  { k: "l", cx: 6, cy: 13, rx: 5.2, ry: 3.8 },
  { k: "l", cx: 22, cy: 14, rx: 3.2, ry: 2.6 },
] as const;
const rank = { d: 3, h: 2, l: 1 };
const labels = [
  { t: "AI / INFRA", x: 170, y: 150 },
  { t: "BACKEND / DATA", x: 236, y: 22 },
  { t: "RUST / SYSTEMS", x: 64, y: 6 },
  { t: "WEB3 / SOLANA", x: 18, y: 226 },
  { t: "FRONTEND", x: 268, y: 228 },
];

function cellClass(x: number, y: number) {
  let best: "d" | "h" | "l" | null = null;
  for (const r of regions) {
    const n = (((x * 7 + y * 13) % 5) - 2) * 0.09;
    const v = ((x - r.cx) / r.rx) ** 2 + ((y - r.cy) / r.ry) ** 2;
    if (v < 1 + n && (!best || rank[r.k] > rank[best])) best = r.k;
  }
  return "cell" + (best ? " c" + best : "") + (x === 4 && y === 14 ? " ring" : "");
}

export default function TerritoryMap() {
  const cells = Array.from({ length: W * H }, (_, i) => cellClass(i % W, Math.floor(i / W)));
  return (
    <figure className="map">
      <div className="map-grid" role="img" aria-label="Map of what I work on: mostly AI and infrastructure now, with shipped work in backend, data, Web3 and frontend, and Rust systems as exploration">
        <div className="map-cells">
          {cells.map((c, i) => <div key={i} className={c} />)}
        </div>
        <span className="live" style={{ left: 226, top: 114 }} aria-hidden="true" />
        {labels.map((l) => (
          <span key={l.t} className="map-label mono" style={{ left: l.x, top: l.y }}>{l.t}</span>
        ))}
      </div>
      <figcaption className="map-legend mono">
        <span><span className="cell cd" />most of my time now</span>
        <span><span className="cell cl" />shipped work</span>
        <span><span className="cell ch" />exploring</span>
        <span><span style={{ width: 14, display: "inline-flex", justifyContent: "center" }}><span className="dot" /></span>live right now</span>
        <span><span className="cell ring" />where I started</span>
      </figcaption>
    </figure>
  );
}
