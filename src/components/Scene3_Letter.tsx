import { useEffect, useState } from "react";

interface Props {
  onNext: () => void;
}

export function Scene3_Letter({ onNext }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  const lines = [
    "Hey baby,",
    "",
    "I know the distance is hard sometimes...",
    "I can't hold your hand when you're sad,",
    "I can't kiss your forehead goodnight,",
    "I can't wipe your tears in person.",
    "",
    "But every pixel on that screen,",
    "every 'goodnight' text...",
    "carries a thousand kisses with it. 💋",
    "",
    "Today, on Kiss Day,",
    "I'm sending you not just one,",
    "but infinite kisses —",
    "for every moment I couldn't be there.",
    "",
    "You are my favorite notification,",
    "my best good morning,",
    "and my sweetest goodnight. 💕",
  ];

  useEffect(() => {
    setTimeout(() => setIsOpen(true), 800);
    setTimeout(() => setShowLetter(true), 1800);
  }, []);

  useEffect(() => {
    if (showLetter && visibleLines < lines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 300);
      return () => clearTimeout(timer);
    }
    if (visibleLines >= lines.length) {
      setTimeout(() => setShowBtn(true), 1000);
    }
  }, [showLetter, visibleLines, lines.length]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4 py-12">
      {/* Envelope */}
      <div className="relative w-full max-w-lg mx-auto">
        {/* Envelope back */}
        <div
          className={`relative mx-auto transition-all duration-1000 ${isOpen ? "mb-4" : ""}`}
          style={{ perspective: "1000px" }}
        >
          {/* Envelope body */}
          <div
            className="w-full rounded-2xl relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255,107,157,0.15), rgba(255,180,200,0.1))",
              border: "1px solid rgba(255,150,180,0.2)",
              backdropFilter: "blur(15px)",
              minHeight: isOpen ? "auto" : "180px",
              transition: "all 1s ease",
            }}
          >
            {/* Envelope flap */}
            <div
              className="absolute top-0 left-0 w-full origin-top z-20"
              style={{
                height: "80px",
                background: "linear-gradient(135deg, rgba(255,120,170,0.2), rgba(255,80,130,0.15))",
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                transform: isOpen ? "rotateX(-180deg)" : "rotateX(0deg)",
                transition: "transform 1s ease",
                backfaceVisibility: "hidden",
              }}
            />

            {/* Heart seal */}
            <div
              className={`absolute top-4 left-1/2 -translate-x-1/2 z-30 text-3xl transition-all duration-700 ${isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"}`}
            >
              ❤️
            </div>

            {/* Letter content */}
            {showLetter && (
              <div className="p-6 pt-8 md:p-8 md:pt-10">
                <div className="space-y-1">
                  {lines.map((line, i) => (
                    <p
                      key={i}
                      className={`transition-all duration-700 ${i < visibleLines ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                      style={{
                        color: line.includes("💋") || line.includes("💕")
                          ? "rgba(255,180,200,0.95)"
                          : "rgba(255,220,230,0.75)",
                        fontSize: i === 0 ? "1.2rem" : "0.95rem",
                        fontStyle: i === 0 ? "normal" : "italic",
                        fontWeight: i === 0 ? 600 : 400,
                        lineHeight: line === "" ? "0.8" : "1.8",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {line || "\u00A0"}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Next button */}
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
          I have something more... ✨
        </button>
      </div>
    </div>
  );
}
