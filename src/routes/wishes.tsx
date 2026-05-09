import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Confetti } from "@/components/Confetti";

export const Route = createFileRoute("/wishes")({
  component: Wishes,
});

const TEXT = "HAPPY BIRTHDAY!";
const COLORS = ["#ff5e7e", "#ff9a3c", "#ffd23f", "#6ee7b7", "#60a5fa", "#c084fc", "#f472b6"];

function Wishes() {
  const navigate = useNavigate();
  const [shownLetters, setShownLetters] = useState(0);
  const [showLine, setShowLine] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setShownLetters((n) => {
        if (n >= TEXT.length) {
          clearInterval(t);
          setTimeout(() => setShowLine(true), 600);
          return n;
        }
        return n + 1;
      });
    }, 180);
    return () => clearInterval(t);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 overflow-hidden bg-night">
      <Confetti count={100} intense />
      <div className="relative z-10 text-center">
        <div className="flex justify-center flex-wrap gap-1 md:gap-2 mb-8">
          {TEXT.split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block text-5xl md:text-7xl font-black"
              style={{
                color: ch === " " ? "transparent" : COLORS[i % COLORS.length],
                textShadow: "0 4px 20px rgba(0,0,0,0.4)",
                width: ch === " " ? "0.5em" : undefined,
                animation: i < shownLetters ? "drop-in 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both" : "none",
                opacity: i < shownLetters ? 1 : 0,
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        {showLine && (
          <div className="animate-pop-in">
            <p className="font-display text-3xl md:text-5xl text-rainbow mb-8">
              Warda ki birthday mubarak ho! 🎉
            </p>
            <button
              onClick={() => navigate({ to: "/final" })}
              className="px-10 py-4 rounded-full bg-festive text-white font-bold text-lg shadow-soft hover:scale-105 transition animate-pulse-glow"
            >
              Aakhri surprise →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
