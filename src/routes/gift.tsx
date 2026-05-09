import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Balloons } from "@/components/Balloons";
import { playPop } from "@/lib/music";

export const Route = createFileRoute("/gift")({
  component: Gift,
});

function Gift() {
  const navigate = useNavigate();
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons count={10} />
      <div className="relative z-10 text-center max-w-xl animate-pop-in">
        <h2 className="text-3xl md:text-5xl font-bold mb-8">What gift do you want? 🎁</h2>

        {!opened ? (
          <button
            onClick={() => { playPop(); setOpened(true); }}
            className="text-9xl hover:scale-110 transition-transform animate-wiggle"
            aria-label="Open gift"
          >
            🎁
          </button>
        ) : (
          <div className="animate-drop-in">
            <div className="text-9xl mb-6">📦</div>
            <div className="bg-card rounded-3xl p-8 shadow-soft border-2 border-accent">
              <p className="text-2xl md:text-3xl font-bold text-rainbow">
                Nothing, moving forward 😂
              </p>
              <p className="mt-4 text-muted-foreground">Bas pyaar hi pyaar hai 💕</p>
            </div>
            <button
              onClick={() => navigate({ to: "/memories" })}
              className="mt-8 px-10 py-4 rounded-full bg-festive text-white font-bold text-lg shadow-soft hover:scale-105 transition animate-pulse-glow"
            >
              Aage chalo →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
