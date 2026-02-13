import { useState, useEffect } from "react";
import { Stars } from "./components/Stars";
import { KissParticles } from "./components/KissParticles";
import { Scene1_Intro } from "./components/Scene1_Intro";
import { Scene2_Distance } from "./components/Scene2_Distance";
import { Scene3_Letter } from "./components/Scene3_Letter";
import { Scene4_Promises } from "./components/Scene4_Promises";
import { Scene5_SendKiss } from "./components/Scene5_SendKiss";

export function App() {
  const [currentScene, setCurrentScene] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  // Enable kiss particles on last scene
  useEffect(() => {
    if (currentScene === 4) {
      setTimeout(() => setShowParticles(true), 2000);
    }
  }, [currentScene]);

  const goToScene = (scene: number) => {
    setTransitioning(true);
    setTimeout(() => {
      setCurrentScene(scene);
      setTransitioning(false);
    }, 800);
  };

  const renderScene = () => {
    switch (currentScene) {
      case 0:
        return <Scene1_Intro onNext={() => goToScene(1)} />;
      case 1:
        return <Scene2_Distance onNext={() => goToScene(2)} />;
      case 2:
        return <Scene3_Letter onNext={() => goToScene(3)} />;
      case 3:
        return <Scene4_Promises onNext={() => goToScene(4)} />;
      case 4:
        return <Scene5_SendKiss />;
      default:
        return <Scene1_Intro onNext={() => goToScene(1)} />;
    }
  };

  return (
    <div className="relative min-h-screen gradient-bg overflow-hidden">
      <Stars />

      {/* Scene navigation dots */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            onClick={() => goToScene(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
              currentScene === i
                ? "bg-pink-400 scale-125 shadow-lg shadow-pink-400/50"
                : "bg-white/20 hover:bg-white/40"
            }`}
            title={["Intro", "Distance", "Letter", "Promises", "Send Kiss"][i]}
          />
        ))}
      </div>

      {/* Main content with transition */}
      <div
        className={`transition-all duration-800 ${
          transitioning
            ? "opacity-0 scale-95 blur-sm"
            : "opacity-100 scale-100 blur-0"
        }`}
        style={{ transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)" }}
      >
        {renderScene()}
      </div>

      {/* Kiss particles overlay */}
      {showParticles && <KissParticles />}

      {/* Ambient glow effects */}
      <div
        className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full pointer-events-none z-0 opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(255,107,157,0.15), transparent 70%)",
          animation: "float 10s ease-in-out infinite",
        }}
      />
      <div
        className="fixed bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full pointer-events-none z-0 opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(100,100,255,0.15), transparent 70%)",
          animation: "float 12s ease-in-out infinite reverse",
        }}
      />

      {/* Subtle watermark */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <p className="text-pink-300/15 text-[10px] tracking-[0.2em] uppercase">
          made with love 💋 for you
        </p>
      </div>
    </div>
  );
}
