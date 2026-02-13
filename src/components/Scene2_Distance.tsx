import { useEffect, useState } from "react";

interface Props {
  onNext: () => void;
}

export function Scene2_Distance({ onNext }: Props) {
  const [showLine, setShowLine] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showKiss, setShowKiss] = useState(false);
  const [kissArrived, setKissArrived] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowLine(true), 800);
    setTimeout(() => setShowText(true), 2000);
    setTimeout(() => setShowKiss(true), 3500);
    setTimeout(() => setKissArrived(true), 6000);
    setTimeout(() => setShowBtn(true), 7000);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-6 overflow-hidden">
      {/* Two glowing orbs representing two people */}
      <div className="relative w-full max-w-3xl h-64 md:h-80">
        {/* Person 1 - You */}
        <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div
            className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl md:text-4xl"
            style={{
              background: "radial-gradient(circle, #4a9eff, #1a5aaa)",
              boxShadow: "0 0 30px rgba(74,158,255,0.5), 0 0 60px rgba(74,158,255,0.3)",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}
          >
            🧑
          </div>
          <span className="text-blue-300/80 text-xs md:text-sm mt-3 tracking-wider">Me</span>
        </div>

        {/* Connection line */}
        <div className="absolute top-1/2 left-[20%] -translate-y-1/2 h-[2px] z-0"
          style={{
            width: showLine ? "60%" : "0%",
            background: "linear-gradient(90deg, #4a9eff, #ff6b9d, #ff6b9d)",
            boxShadow: "0 0 10px rgba(255,107,157,0.5)",
            transition: "width 2s ease-in-out",
          }}
        >
          {/* Dotted pulse along the line */}
          {showLine && (
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-pink-300"
                  style={{
                    left: `${i * 14}%`,
                    top: "-2px",
                    animation: `twinkle ${1 + i * 0.2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Flying Kiss */}
        {showKiss && (
          <div
            className="absolute text-3xl md:text-5xl z-20"
            style={{
              animation: "sendKiss 2.5s ease-in-out forwards",
            }}
          >
            💋
          </div>
        )}

        {/* Person 2 - Her */}
        <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div
            className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl md:text-4xl transition-all duration-1000 ${kissArrived ? "scale-110" : ""}`}
            style={{
              background: "radial-gradient(circle, #ff6b9d, #cc3366)",
              boxShadow: kissArrived
                ? "0 0 50px rgba(255,107,157,0.8), 0 0 100px rgba(255,107,157,0.4)"
                : "0 0 30px rgba(255,107,157,0.5), 0 0 60px rgba(255,107,157,0.3)",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}
          >
            👩
          </div>
          <span className="text-pink-300/80 text-xs md:text-sm mt-3 tracking-wider">You</span>
          {kissArrived && (
            <span className="text-2xl mt-1" style={{ animation: "bounceIn 0.6s ease forwards" }}>
              😊💕
            </span>
          )}
        </div>
      </div>

      {/* Text */}
      <div className={`text-center mt-8 transition-all duration-[1500ms] ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h2 className="text-2xl md:text-4xl text-white/90 font-light leading-relaxed">
          Miles apart, but my kisses
        </h2>
        <h2 className="text-2xl md:text-4xl shimmer-text font-semibold mt-1">
          always find their way to you
        </h2>
        <p className="text-pink-300/50 mt-6 text-sm md:text-base max-w-md mx-auto italic">
          Every night I look at the same moon and send you a kiss through the stars ✨
        </p>
      </div>

      {/* Next button */}
      <div className={`mt-10 transition-all duration-1000 ${showBtn ? "opacity-100" : "opacity-0"}`}>
        <button
          onClick={onNext}
          className="px-8 py-3 rounded-full text-pink-100 tracking-wider transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            background: "linear-gradient(135deg, rgba(255,107,157,0.25), rgba(200,80,130,0.2))",
            border: "1px solid rgba(255,150,180,0.25)",
            backdropFilter: "blur(10px)",
          }}
        >
          But wait, there's more... 💌
        </button>
      </div>
    </div>
  );
}
