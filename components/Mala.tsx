// 150 beads, one for each day, strung along an arch.
const R = 390, LEG = 60, CX = 450, CY = 450, LENGTH = LEG * 2 + Math.PI * R;
const beads = Array.from({ length: 150 }, (_, i) => {
  const d = (i / 149) * LENGTH;
  if (d < LEG) return [CX - R, CY + LEG - d];
  if (d > LENGTH - LEG) return [CX + R, CY + d - (LENGTH - LEG)];
  const a = Math.PI - (d - LEG) / R;
  return [CX + R * Math.cos(a), CY - R * Math.sin(a)];
}).map(([x, y]) => [x.toFixed(1), y.toFixed(1)]);

export function Mala({ month }: { month: number }) {
  return (
    <svg className="mala" viewBox="40 40 820 490" aria-hidden>
      {beads.map(([cx, cy], i) => {
        const m = Math.floor(i / 30);
        return <circle key={i} cx={cx} cy={cy} r={i % 30 === 0 ? 6.4 : 3.5} className={m === month ? "now" : m < month ? "past" : ""} />;
      })}
    </svg>
  );
}
