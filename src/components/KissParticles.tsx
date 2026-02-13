import { useState, useCallback, useEffect } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
}

export function KissParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const emojis = ["💋", "💕", "💗", "💖", "😘", "✨"];

  const addParticle = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const newParticles = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 60,
      y: y + (Math.random() - 0.5) * 30,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      size: Math.random() * 20 + 16,
    }));

    setParticles((prev) => [...prev, ...newParticles]);
  }, []);

  useEffect(() => {
    if (particles.length > 0) {
      const timer = setTimeout(() => {
        setParticles((prev) => prev.slice(5));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [particles]);

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-auto"
      onClick={addParticle}
      onTouchStart={addParticle}
      style={{ cursor: "none" }}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute kiss-particle pointer-events-none select-none"
          style={{
            left: p.x,
            top: p.y,
            fontSize: `${p.size}px`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
