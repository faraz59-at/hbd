import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Balloons } from "@/components/Balloons";
import { Confetti } from "@/components/Confetti";

export const Route = createFileRoute("/final")({
  component: Final,
});

function Final() {
  const [blast, setBlast] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#fff5ec",
      });
      const link = document.createElement("a");
      link.download = "Warda-Birthday-Card.png";
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error(e);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-10 overflow-hidden">
      <Balloons count={14} />
      {blast && <Confetti count={200} intense />}
      <div className="relative z-10 max-w-2xl w-full">
        <div
          ref={cardRef}
          className="bg-card/95 backdrop-blur rounded-3xl p-8 md:p-12 shadow-soft border-4 border-accent text-center animate-pop-in"
        >
          <p className="font-display text-2xl md:text-3xl text-rainbow mb-2">From the heart</p>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Happy Birthday To You,
            <br />
            <span className="text-rainbow">Warda 💖</span>
          </h1>

          <p className="text-base md:text-lg leading-relaxed text-foreground/90 mb-6">
            Aaj ka din sirf ek date nahi hai — yeh us insaan ki kahani ka jashn hai
            jo apni hansi se mehfilein roshan kar deti hai. Tumhari hansi mein woh
            sukoon hai jo kisi geet mein bhi nahi milta. Tumhari aankhon mein woh
            sapne hain jo har subah ko khoobsurat banate hain. Allah tumhe woh sab
            de jo tumne kabhi maanga, aur woh bhi jo maangne se reh gaya. Tumhari
            zindagi roshni, muhabbat aur sukoon se bhari rahe — har saal, har lamha. 🎂✨
          </p>

          <div className="bg-secondary rounded-2xl p-4 border border-accent/40">
            <p className="text-sm md:text-base font-semibold">
              💌 With all my love
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => setBlast(true)}
            className="px-8 py-4 rounded-full bg-festive text-white font-bold text-lg shadow-soft hover:scale-105 transition animate-pulse-glow"
          >
            🎉 Celebrate!
          </button>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="px-8 py-4 rounded-full bg-card border-4 border-primary text-primary font-bold text-lg shadow-soft hover:scale-105 transition disabled:opacity-60"
          >
            {downloading ? "Saving..." : "⬇️ Download Card"}
          </button>
        </div>
      </div>
    </main>
  );
}
