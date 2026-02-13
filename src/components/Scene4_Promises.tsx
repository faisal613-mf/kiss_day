import { useEffect, useState } from "react";

interface Props {
  onNext: () => void;
}

const promises = [
  { emoji: "🌅", text: "A kiss every morning through my 'good morning' text" },
  { emoji: "🌙", text: "A kiss every night hidden in my 'goodnight, baby'" },
  { emoji: "📱", text: "A kiss every time I see your name on my screen" },
  { emoji: "😢", text: "A kiss for every tear the distance has caused" },
  { emoji: "✈️", text: "A kiss saved for when I finally see you again" },
  { emoji: "♾️", text: "And infinite kisses... just because you're mine" },
];

export function Scene4_Promises({ onNext }: Props) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= promises.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (visibleCount >= promises.length) {
      setTimeout(() => setShowBtn(true), 1200);
    }
  }, [visibleCount]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-6 py-12">
      <h2
        className="text-2xl md:text-4xl text-center mb-12 shimmer-text font-semibold"
        style={{ animation: "fadeInUp 1s ease forwards" }}
      >
        My Kiss Day Promises 💋
      </h2>

      <div className="w-full max-w-lg space-y-4">
        {promises.map((promise, i) => (
          <div
            key={i}
            className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-700 ${
              i < visibleCount
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-[-40px]"
            }`}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,150,180,0.1)",
              backdropFilter: "blur(5px)",
              transitionDelay: `${i * 100}ms`,
            }}
          >
            <span
              className="text-2xl md:text-3xl flex-shrink-0 mt-0.5"
              style={{ animation: i < visibleCount ? "bounceIn 0.6s ease forwards" : "none" }}
            >
              {promise.emoji}
            </span>
            <p className="text-pink-100/80 text-sm md:text-base leading-relaxed pt-1">
              {promise.text}
            </p>
            <span className="text-pink-400/60 text-lg flex-shrink-0 mt-0.5">💋</span>
          </div>
        ))}
      </div>

      {/* Counter */}
      {visibleCount >= promises.length && (
        <div
          className="mt-8 text-center"
          style={{ animation: "fadeInUp 1s ease forwards" }}
        >
          <p className="text-pink-300/50 text-sm">
            Total kisses owed: <span className="text-pink-300 text-lg font-bold">∞</span>
          </p>
        </div>
      )}

      <div className={`mt-8 transition-all duration-1000 ${showBtn ? "opacity-100" : "opacity-0"}`}>
        <button
          onClick={onNext}
          className="px-8 py-3 rounded-full text-pink-100 tracking-wider transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            background: "linear-gradient(135deg, rgba(255,107,157,0.25), rgba(200,80,130,0.2))",
            border: "1px solid rgba(255,150,180,0.25)",
            backdropFilter: "blur(10px)",
          }}
        >
          One last thing... 💕
        </button>
      </div>
    </div>
  );
}
