import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Balloons } from "@/components/Balloons";
import { startMusic } from "@/lib/music";
import teddy from "@/assets/teddy.png";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const unlock = () => {
    startMusic();
    navigate({ to: "/atm" });
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons />
      <div className="relative z-10 text-center max-w-xl animate-pop-in">
        <p className="font-display text-3xl md:text-5xl text-rainbow mb-4">For You, Warda</p>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
          A tiny gift, a big heart 💝
        </h1>
        <div className="flex justify-center mb-8">
          <img
            src={teddy}
            alt="Cute teddy bear holding a gift"
            width={280}
            height={280}
            className="drop-shadow-2xl animate-wiggle"
          />
        </div>
        <p className="text-lg text-muted-foreground mb-8">
          Teddy ne tumhare liye kuch chhupa rakha hai... 🎁
        </p>
        <button
          onClick={unlock}
          className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full bg-festive text-white font-bold text-lg shadow-soft animate-pulse-glow hover:scale-105 transition-transform"
        >
          <span>🔓 Unlock Your Gift</span>
        </button>
        <p className="mt-6 text-xs text-muted-foreground">
          🎵 Tap karte hi music shuru ho jayega
        </p>
      </div>
    </main>
  );
}
