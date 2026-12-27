/** La misma hoja, semana a semana: cada una conserva lo de las anteriores. */
export default function Hojita({ n }) {
  const L = (x, y, w, c = '#aab3c9', h = 2.4) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="1" fill={c} />;
  const v = (d) => n >= d;
  return (
    <svg viewBox="0 0 120 156" aria-hidden="true">
      <path d="M4 4h92l20 20v128H4z" fill="#fff" /><path d="M96 4v20h20z" fill="#d5cdf6" />
      <rect x="14" y="16" width="70" height="7" fill="#9fe0d6" />{L(14, 18, 66, '#152d60', 3)}
      {v(12) && <path d="M15 33q6-10 9 0t8-2 8 1 12-2" fill="none" stroke="#27509c" strokeWidth="1.8" />}
      {v(2) && <g stroke="#d94453" strokeWidth="1.6" fill="none"><path d="M100 40h9M100 45h7M100 50h9" /></g>}
      {v(10) && <>{L(14, 42, 80)}{L(14, 47, 74)}{L(14, 52, 78)}</>}
      {v(3) && [60, 67].map((y) => <g key={y}><rect x="14" y={y} width="5" height="5" fill="none" stroke="#27747b" strokeWidth="1.4" />{L(23, y + 1, 28)}</g>)}
      {v(5) && <path d="M15 62l2 2 4-5M15 69l2 2 4-5" fill="none" stroke="#27747b" strokeWidth="1.8" />}
      {v(7) && <>{L(14, 78, 38)}{L(14, 83, 35)}{L(14, 88, 38)}{L(14, 93, 30)}</>}
      {v(6) && <g fill="none" stroke="#5d4fa0" strokeWidth="1.2"><path d="M60 60h46v22H60zM60 67.500h46M60 75h46M75 60v22M91 60v22" /><path d="M60 60h46v7.500H60z" fill="#d9d0fa" /></g>}
      {v(8) && <g><path d="M60 112V90M60 112h46" stroke="#3a4766" strokeWidth="1.2" /><path d="M65 112v-8h7v8zM76 112v-14h7v14zM87 112v-11h7v11z" fill="#f0a63a" /></g>}
      {v(9) && <>{L(14, 101, 38)}{L(14, 106, 36)}{L(14, 111, 24)}</>}
      {v(4) && <>{L(14, 122, 76, '#7f8bab', 1.8)}{L(14, 127, 82, '#7f8bab', 1.8)}{L(14, 132, 70, '#7f8bab', 1.8)}{L(14, 137, 79, '#7f8bab', 1.8)}</>}
      {n === 5 && <path d="M12 128h86M12 138h83" stroke="#d94453" strokeWidth="1.6" />}
      {v(11) && <path d="M102 121l2 3 5-6M102 131l2 3 5-6" fill="none" stroke="#2f7040" strokeWidth="2" />}
    </svg>
  );
}
