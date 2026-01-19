"use client";

import { memo, useMemo } from "react";

function AnimatedBackgroundInner() {
  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 150; i++) {
      starArray.push({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 2,
      });
    }
    return starArray;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0a0a0a]">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            boxShadow: "0 0 4px rgba(255, 255, 255, 0.6)",
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#e4ff1a]/5 via-transparent to-transparent" />
      
      <div 
        className="absolute w-[600px] h-[600px] rounded-full bg-[#e4ff1a]/10 blur-[180px] animate-pulse"
        style={{ top: "5%", left: "10%" }}
      />
      
      <div 
        className="absolute w-[500px] h-[500px] rounded-full bg-[#00ff88]/[0.08] blur-[160px] animate-pulse"
        style={{ top: "30%", right: "5%", animationDelay: "1s" }}
      />
      
      <div 
        className="absolute w-[450px] h-[450px] rounded-full bg-[#a855f7]/[0.06] blur-[140px] animate-pulse"
        style={{ top: "60%", left: "30%", animationDelay: "2s" }}
      />
    </div>
  );
}

export const AnimatedBackground = memo(AnimatedBackgroundInner);
