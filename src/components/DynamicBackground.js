import React from "react";
import ColorBends from "./color-blends";

const DynamicBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Primary Animated Background */}
      <ColorBends
        speed={0.15}
        scale={1.2}
        frequency={1.5}
        warpStrength={1.2}
        colors={["#4f46e5", "#3b82f6", "#8b5cf6", "#0f172a"]} // Indigo, Blue, Purple, Slate
        transparent={false}
        noise={0.05}
      />

      {/* Overlay Glows for Depth */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse"
        style={{ animationDelay: "2s" }}
      />
    </div>
  );
};

export default DynamicBackground;
