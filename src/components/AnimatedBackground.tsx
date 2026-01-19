"use client";

import { memo } from "react";

function AnimatedBackgroundInner() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0a0a0a]">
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
