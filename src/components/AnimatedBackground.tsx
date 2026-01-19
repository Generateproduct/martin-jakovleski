"use client";

import { memo } from "react";

function AnimatedBackgroundInner() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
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
