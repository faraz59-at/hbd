import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Balloons } from "@/components/Balloons";
import m1 from "@/assets/memory1.jpg";
import m2 from "@/assets/memory2.jpg";
import m3 from "@/assets/memory3.jpg";

export const Route = createFileRoute("/memories")({
  component: Memories,
});

const SLIDES = [
  { img: m1, quote: "Tum hansti ho to duniya bhi muskuraati hai." },
  { img: m2, quote: "Dil ke har kone mein sirf tumhari yaadein basti hain." },
  { img: m3, quote: "Tumhari roshni se hi meri raatein chamakti hain." },
];

function Memories() {
  const navigate = useNavigate();
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons count={8} />
      <div className="relative z-10 w-full max-w-2xl text-center">
        <p className="font-display text-3xl md:text-4xl text-rainbow mb-6">Some Sweet Yaadein</p>
        <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-soft border-4 border-white">
          {SLIDES.map((s, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ${i === idx ? "opacity-100" : "opacity-0"}`}
            >
              <img src={s.img} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 text-white text-lg md:text-2xl font-display drop-shadow-lg">
                "{s.quote}"
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-2 mt-4">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-2 bg-muted-foreground/40"}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
        <button
          onClick={() => navigate({ to: "/cake" })}
          className="mt-8 px-10 py-4 rounded-full bg-festive text-white font-bold text-lg shadow-soft hover:scale-105 transition animate-pulse-glow"
        >
          Cake time 🎂 →
        </button>
      </div>
    </main>
  );
}
