import React from "react";
import "../styles/SpiralPattern.css";

export default function SpiralPattern({ speed, intensity }) {
  return (
    <div className="spiral-pattern" style={{ 
        "--speed": `${6 / speed}s`,
        transform: `scale(${intensity})` }}>
      {[...Array(70)].map((_, i) => (
        <div key={i} className="circle" style={{ animationDelay: `${i * 0.3}s` }}></div>
      ))}
    </div>
  );
}
