import { useState, useCallback, useEffect, useRef } from "react";

interface KissRain {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  emoji: string;
}

export function Scene5_SendKiss() {
  const [kissSent, setKissSent] = useState(false);
  const [kissCount, setKissCount] = useState(0);
  const [rainKisses, setRainKisses] = useState<KissRain[]>([]);
  const [showMessage, setShowMessage] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const emojis = ["💋", "💕", "💗", "💖", "😘", "❤️", "💘", "💝"];

  const sendKiss = useCallback(() => {
    setKissSent(true);
    setKissCount((c) => c + 1);

    // Add ripple
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setRipples((prev) => [
        ...prev,
        { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      ]);
    }

    // Add rain kisses
    const newKisses: KissRain[] = Array.from({ length: 25 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      size: 16 + Math.random() * 24,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }));
    setRainKisses((prev) => [...prev, ...newKisses]);

    setTimeout(() => setKissSent(false), 600);
    setTimeout(() => {
      setRainKisses((prev) => prev.filter((k) => !newKisses.includes(k)));
    }, 5000);
  }, []);

  useEffect(() => {
    if (kissCount >= 3 && !showMessage) {
      setTimeout(() => setShowMessage(true), 1000);
    }
  }, [kissCount, showMessage]);

  // Clean ripples
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-6 py-12 overflow-hidden">
      {/* Kiss rain */}
      {rainKisses.map((k) => (
        <span
          key={k.id}
          className="fixed pointer-events-none select-none z-40"
          style={{
            left: `${k.x}%`,
            top: "-5%",
            fontSize: `${k.size}px`,
            animation: `kiss-rain ${k.duration}s linear ${k.delay}s forwards`,
          }}
        >
          {k.emoji}
        </span>
      ))}

      {/* Ripples */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className="fixed pointer-events-none z-30 rounded-full border-2 border-pink-400/50"
          style={{
            left: r.x - 30,
            top: r.y - 30,
            width: 60,
            height: 60,
            animation: "ripple 1s ease-out forwards",
          }}
        />
      ))}

      {/* Title */}
      <div className="text-center mb-10" style={{ animation: "fadeInUp 1s ease forwards" }}>
        <h2 className="text-3xl md:text-5xl shimmer-text font-bold mb-3">
          Send Me a Kiss!
        </h2>
        <p className="text-pink-200/50 text-sm md:text-base">
          Tap the button and watch the magic ✨
        </p>
      </div>

      {/* Big kiss button */}
      <button
        ref={btnRef}
        onClick={sendKiss}
        className={`relative w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center transition-all duration-300 ${
          kissSent ? "scale-90" : "hover:scale-110"
        }`}
        style={{
          background: "radial-gradient(circle at 40% 40%, #ff6b9d, #cc3366, #991144)",
          boxShadow: kissSent
            ? "0 0 80px rgba(255,107,157,0.8), 0 0 160px rgba(255,107,157,0.4), inset 0 0 40px rgba(255,200,220,0.2)"
            : "0 0 40px rgba(255,107,157,0.4), 0 0 80px rgba(255,107,157,0.2), inset 0 0 20px rgba(255,200,220,0.1)",
          animation: "pulse-glow 2s ease-in-out infinite",
        }}
      >
        <span className={`text-6xl md:text-7xl transition-transform duration-300 ${kissSent ? "scale-150" : ""}`} style={{ animation: "glow-pulse 2s ease-in-out infinite" }}>
          💋
        </span>
        {/* Outer ring */}
        <div
          className="absolute inset-[-8px] rounded-full border border-pink-400/20"
          style={{ animation: "ripple 3s ease-out infinite" }}
        />
        <div
          className="absolute inset-[-16px] rounded-full border border-pink-400/10"
          style={{ animation: "ripple 3s ease-out infinite 1s" }}
        />
      </button>

      {/* Kiss counter */}
      <div className="mt-8 text-center">
        <p className="text-pink-300/70 text-sm">
          Kisses sent: <span className="text-pink-200 text-xl font-bold">{kissCount}</span>
        </p>
        {kissCount > 0 && kissCount < 3 && (
          <p className="text-pink-300/40 text-xs mt-2 italic">Keep tapping! 😘</p>
        )}
      </div>

      {/* Secret message after 3 kisses */}
      {showMessage && (
        <div
          className="mt-10 text-center max-w-md glass rounded-2xl p-6 md:p-8"
          style={{ animation: "fadeInUp 1s ease forwards" }}
        >
          <p className="text-3xl mb-4">🥺💕</p>
          <p className="text-pink-100/80 text-base md:text-lg leading-relaxed italic">
            "I felt every single one of those! Can't wait for the day when your kisses aren't just virtual anymore..."
          </p>
          <p className="text-pink-300/50 text-sm mt-4">
            Until then, every call is a kiss, every text is a hug, and every moment with you — even through a screen — is everything. 💋
          </p>
          <div className="mt-6 text-4xl heartbeat">
            👩‍❤️‍💋‍👨
          </div>
          <p className="text-pink-200/60 text-xs mt-6 tracking-wider uppercase">
            Happy Kiss Day, My Love 💋
          </p>
          <p className="text-pink-300/30 text-xs mt-2">
            Tap anywhere on the screen to spread more kisses ✨
          </p>
        </div>
      )}
    </div>
  );
}
