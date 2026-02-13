import { useEffect, useState } from "react";

interface Props {
  onNext: () => void;
}

export function Scene1_Intro({ onNext }: Props) {
  const [show, setShow] = useState(false);
  const [showSubtext, setShowSubtext] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 500);
    setTimeout(() => setShowSubtext(true), 2000);
    setTimeout(() => setShowButton(true), 3500);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-6">
      {/* Moon */}
      <div className="absolute top-16 right-16 w-20 h-20 md:w-28 md:h-28 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 35%, #fff8e7, #f0d890, #c4a44a)",
          boxShadow: "0 0 60px rgba(255, 248, 200, 0.4), 0 0 120px rgba(255, 248, 200, 0.2)",
        }}
      />

      {/* Main content */}
      <div className="text-center z-10">
        <div
          className={`transition-all duration-[2000ms] ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="text-pink-300/70 text-sm md:text-base tracking-[0.3em] uppercase mb-4">
            February 13th
          </p>
          <h1 className="text-5xl md:text-8xl font-bold shimmer-text mb-2" style={{ fontFamily: "'Georgia', serif" }}>
            Happy
          </h1>
          <h1 className="text-6xl md:text-9xl font-bold shimmer-text" style={{ fontFamily: "'Georgia', serif" }}>
            Kiss Day
          </h1>
          <div className="mt-6 text-4xl md:text-6xl heartbeat">💋</div>
        </div>

        <div
          className={`mt-8 transition-all duration-[1500ms] ${showSubtext ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-pink-200/60 text-lg md:text-xl italic max-w-lg mx-auto leading-relaxed">
            "Distance means so little when someone means so much..."
          </p>
        </div>

        <div
          className={`mt-12 transition-all duration-1000 ${showButton ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
        >
          <button
            onClick={onNext}
            className="group relative px-8 py-4 rounded-full overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, rgba(255,107,157,0.3), rgba(255,150,180,0.2))",
              border: "1px solid rgba(255,150,180,0.3)",
              backdropFilter: "blur(10px)",
            }}
          >
            <span className="relative z-10 text-pink-100 text-lg tracking-wider">
              Open My Heart 💌
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-rose-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>
      </div>

      {/* Floating emojis */}
      {["💋", "💕", "✨", "💗", "😘", "💋"].map((emoji, i) => (
        <span
          key={i}
          className="absolute text-2xl md:text-3xl floating pointer-events-none opacity-30"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${4 + i * 0.5}s`,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}
