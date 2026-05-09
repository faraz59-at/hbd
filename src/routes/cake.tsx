import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Balloons } from "@/components/Balloons";
import { Confetti } from "@/components/Confetti";
import { playKnife } from "@/lib/music";
import cake from "@/assets/cake.png";
import slice from "@/assets/cake-slice.png";

export const Route = createFileRoute("/cake")({
  component: Cake,
});

function Cake() {
  const navigate = useNavigate();
  const [cut, setCut] = useState(false);

  const onCut = () => {
    if (cut) return;
    playKnife();
    setCut(true);
    setTimeout(() => {}, 1200);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons count={10} />
      {cut && <Confetti count={120} intense />}
      <div className="relative z-10 text-center max-w-xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-3 animate-pop-in">
          {cut ? "Wish lag gayi! 🌟" : "Cake pe tap karo 🔪"}
        </h2>
        <p className="text-muted-foreground mb-8">
          {cut ? "Ab piece enjoy karo..." : "Knife chalegi, candles bujhengi, confetti girega"}
        </p>

        <button onClick={onCut} className="relative group inline-block" aria-label="Cut the cake">
          {!cut ? (
            <>
              <img src={cake} alt="Birthday cake" width={320} height={320} className="drop-shadow-2xl group-hover:scale-105 transition-transform" />
              <div className="absolute inset-0 flex items-end justify-center pb-32 pointer-events-none">
                <div className="flex gap-6">
                  <span className="block w-3 h-6 bg-yellow-300 rounded-full blur-sm animate-flicker" />
                  <span className="block w-3 h-6 bg-yellow-300 rounded-full blur-sm animate-flicker" style={{ animationDelay: "0.15s" }} />
                  <span className="block w-3 h-6 bg-yellow-300 rounded-full blur-sm animate-flicker" style={{ animationDelay: "0.3s" }} />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 text-5xl animate-wiggle">🔪</div>
            </>
          ) : (
            <img src={slice} alt="Cake slice" width={320} height={320} className="drop-shadow-2xl animate-drop-in" />
          )}
        </button>

        {cut && (
          <button
            onClick={() => navigate({ to: "/wishes" })}
            className="mt-10 px-10 py-4 rounded-full bg-festive text-white font-bold text-lg shadow-soft hover:scale-105 transition animate-pulse-glow"
          >
            Surprise dekho ✨
          </button>
        )}
      </div>
    </main>
  );
}
