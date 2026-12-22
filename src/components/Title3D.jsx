// Constellations: star positions, joined in order.
const SIGNS = {
  leo: "20,70 55,48 100,58 150,30 185,12 220,22 210,50 170,62 150,30",
  scorpio: "15,20 45,28 70,18 95,45 125,70 165,84 210,78 245,55 232,36",
  orion: "60,10 95,45 120,50 145,55 200,92 235,20 145,55 95,45 70,90",
};

export default function Title3D({ lines, sign }) {
  let i = 0;
  const letters = text => text.split(/( )/).map((word, w) => word === " " ? " " :
    <span className="t-word" key={w}>{[...word].map((c, k) => <span className="t-letter" key={k} style={{ "--i": i++ }}>{c}</span>)}</span>);

  const tilt = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 24}deg`);
    e.currentTarget.style.setProperty("--rx", `${(.5 - (e.clientY - r.top) / r.height) * 20}deg`);
  };
  const reset = e => ["--rx", "--ry"].forEach(v => e.currentTarget.style.removeProperty(v));

  return (
    <h2 className="title3d" aria-label={lines.map(l => l.join("")).join(" ")} onPointerMove={tilt} onPointerLeave={reset}>
      <span className="t-stage" aria-hidden="true">
        {lines.map(([plain, accent = ""], n) => <span className="t-line" key={n}>{letters(plain)}<em>{letters(accent)}</em></span>)}
      </span>
      <svg viewBox="0 0 260 100" aria-hidden="true">
        <polyline points={SIGNS[sign]} pathLength="1" />
        {SIGNS[sign].split(" ").map((p, n) => <circle key={n} cx={p.split(",")[0]} cy={p.split(",")[1]} r="2.2" />)}
      </svg>
    </h2>
  );
}
