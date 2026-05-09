import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Balloons } from "@/components/Balloons";
import { playPop } from "@/lib/music";

export const Route = createFileRoute("/atm")({
  component: ATM,
});

const PIN = "0510";

function ATM() {
  const navigate = useNavigate();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const press = (d: string) => {
    if (pin.length >= 4) return;
    playPop();
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === PIN) navigate({ to: "/treats" });
        else { setError(true); setPin(""); }
      }, 400);
    }
  };
  const clear = () => { setPin(""); setError(false); };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons count={10} />
      <div className="relative z-10 w-full max-w-sm">
        <div className={`bg-night rounded-3xl p-6 shadow-soft ${error ? "animate-shake" : ""}`}>
          <div className="text-center mb-4">
            <p className="font-display text-2xl text-rainbow">Birthday ATM</p>
            <p className="text-white/70 text-sm mt-1">Enter the secret PIN to continue</p>
          </div>
          <div className="bg-black/40 rounded-xl p-4 mb-4 border border-white/10">
            <div className="flex justify-center gap-3 h-12 items-center">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-full transition-all ${
                    pin.length > i ? "bg-accent shadow-glow scale-110" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
            {error && <p className="text-center text-rose-300 text-sm mt-2">Galat PIN! Try again 💔</p>}
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["1","2","3","4","5","6","7","8","9"].map((d) => (
              <button
                key={d}
                onClick={() => press(d)}
                className="aspect-square rounded-2xl bg-white/10 hover:bg-white/20 text-white text-2xl font-bold backdrop-blur transition-all hover:scale-105 border border-white/10"
              >{d}</button>
            ))}
            <button onClick={clear} className="aspect-square rounded-2xl bg-rose-500/30 text-white font-semibold hover:bg-rose-500/50 transition border border-white/10">⌫</button>
            <button onClick={() => press("0")} className="aspect-square rounded-2xl bg-white/10 hover:bg-white/20 text-white text-2xl font-bold transition border border-white/10">0</button>
            <div />
          </div>
          <p className="text-center text-white/40 text-xs mt-4">💡 Hint: kuch khaas tareekh...</p>
        </div>
      </div>
    </main>
  );
}
