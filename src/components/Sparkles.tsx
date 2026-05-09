import { useEffect, useState } from "react";

type S = { id: number; x: number; y: number; color: string };
const COLORS = ["#ffd23f", "#ff6b9d", "#c084fc", "#6ee7b7"];

export function Sparkles() {
  const [items, setItems] = useState<S[]>([]);

  useEffect(() => {
    let id = 0;
    let last = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 60) return;
      last = now;
      const s: S = {
        id: id++,
        x: e.clientX,
        y: e.clientY,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      };
      setItems((prev) => [...prev.slice(-15), s]);
      setTimeout(() => setItems((prev) => prev.filter((p) => p.id !== s.id)), 800);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {items.map((s) => (
        <svg
          key={s.id}
          className="absolute"
          style={{
            left: s.x - 8,
            top: s.y - 8,
            animation: "sparkle-fade 0.8s ease-out forwards",
          }}
          width="16" height="16" viewBox="0 0 16 16"
        >
          <path d="M8 0 L9.5 6.5 L16 8 L9.5 9.5 L8 16 L6.5 9.5 L0 8 L6.5 6.5 Z" fill={s.color} />
        </svg>
      ))}
    </div>
  );
}
