import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Balloons } from "@/components/Balloons";
import { playPop } from "@/lib/music";

export const Route = createFileRoute("/treats")({
  component: Treats,
});

const TREATS = [
  { name: "Home Food", emoji: "🍲" },
  { name: "Aussie", emoji: "🍔" },
  { name: "Tim Hortons", emoji: "☕" },
  { name: "Movie Ticket", emoji: "🎬" },
];

function Treats() {
  const navigate = useNavigate();
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (n: string) => {
    playPop();
    setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  };

  const ok = picked.length >= 2;

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons count={10} />
      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-8 animate-pop-in">
          <p className="font-display text-2xl md:text-3xl text-rainbow mb-2">Question Time</p>
          <h2 className="text-3xl md:text-5xl font-bold">What treat will you give me? 😋</h2>
          <p className="text-muted-foreground mt-3">Choose at least 2 — koi shaq nahi 😉</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {TREATS.map((t, i) => {
            const on = picked.includes(t.name);
            return (
              <button
                key={t.name}
                onClick={() => toggle(t.name)}
                style={{ animationDelay: `${i * 80}ms` }}
                className={`animate-pop-in rounded-3xl p-6 md:p-8 text-left shadow-soft border-2 transition-all hover:scale-[1.03] ${
                  on
                    ? "bg-festive text-white border-accent shadow-glow"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                <div className="text-5xl mb-3">{t.emoji}</div>
                <div className="text-xl md:text-2xl font-bold">{t.name}</div>
                {on && <div className="mt-2 text-sm">✓ Promised!</div>}
              </button>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Selected: <span className="font-bold text-primary">{picked.length}</span> / minimum 2
          </p>
          <button
            disabled={!ok}
            onClick={() => navigate({ to: "/gift" })}
            className={`px-10 py-4 rounded-full font-bold text-lg transition-all ${
              ok
                ? "bg-festive text-white shadow-soft hover:scale-105 animate-pulse-glow"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </main>
  );
}
