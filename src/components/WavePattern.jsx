import React from "react";
import "../styles/WavePattern.css";

export default function WavePattern({ speed, intensity }) {
  return (
    <div className="wave-pattern" style={{ 
        "--speed": `${5 / speed}s`,
        transform: `scale(${intensity})` }}>
      {[...Array(15)].map((_, i) => (
        <div key={i} className="wave" style={{ animationDelay: `${i * 0.3}s` }}></div>
      ))}
    </div>
  );
}
