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
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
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
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#e4ff1a]/8 via-transparent to-transparent" />
      
      <div 
        className="absolute w-[800px] h-[800px] rounded-full blur-[200px] animate-pulse"
        style={{ 
          top: "5%", 
          left: "10%",
          background: "rgba(228, 255, 26, 0.15)"
        }}
      />
      
      <div 
        className="absolute w-[700px] h-[700px] rounded-full blur-[180px] animate-pulse"
        style={{ 
          top: "30%", 
          right: "5%", 
          animationDelay: "1s",
          background: "rgba(0, 255, 136, 0.12)"
        }}
      />
      
      <div 
        className="absolute w-[600px] h-[600px] rounded-full blur-[160px] animate-pulse"
        style={{ 
          top: "60%", 
          left: "30%", 
          animationDelay: "2s",
          background: "rgba(168, 85, 247, 0.1)"
        }}
      />
    </div>
  );
}

export const AnimatedBackground = memo(AnimatedBackgroundInner);
