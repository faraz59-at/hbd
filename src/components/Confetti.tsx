import { useMemo } from "react";

const COLORS = ["#ff6b9d", "#ffd23f", "#6ee7b7", "#60a5fa", "#c084fc", "#ff9a3c", "#f472b6"];

export function Confetti({ count = 80, intense = false }: { count?: number; intense?: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * (intense ? 1 : 3),
        duration: 2 + Math.random() * 3,
        size: 6 + Math.random() * 10,
        color: COLORS[i % COLORS.length],
        rot: Math.random() * 360,
      })),
    [count, intense]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: -20,
            width: p.size,
            height: p.size * 0.4,
            background: p.color,
            transform: `rotate(${p.rot}deg)`,
            animation: `confetti-fall ${p.duration}s ${p.delay}s linear forwards`,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
}
