import { useMemo } from "react";

const COLORS = ["#ff6b9d", "#ffd23f", "#6ee7b7", "#60a5fa", "#c084fc", "#ff9a3c"];

export function Balloons({ count = 14 }: { count?: number }) {
  const balloons = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 10,
        size: 28 + Math.random() * 28,
        color: COLORS[i % COLORS.length],
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {balloons.map((b) => (
        <div
          key={b.id}
          className="absolute animate-float-up"
          style={{
            left: `${b.left}%`,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        >
          <Balloon size={b.size} color={b.color} />
        </div>
      ))}
    </div>
  );
}

function Balloon({ size, color }: { size: number; color: string }) {
  return (
    <div className="animate-balloon-sway" style={{ width: size, height: size * 1.25 }}>
      <svg viewBox="0 0 60 80" width={size} height={size * 1.33}>
        <ellipse cx="30" cy="32" rx="26" ry="32" fill={color} />
        <ellipse cx="22" cy="22" rx="6" ry="10" fill="white" opacity="0.4" />
        <polygon points="27,64 33,64 30,70" fill={color} />
        <line x1="30" y1="70" x2="30" y2="80" stroke="#888" strokeWidth="1" />
      </svg>
    </div>
  );
}
