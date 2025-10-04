import React from "react";
import "../styles/ParticlePattern.css";

export default function ParticlePattern({ speed, intensity }) {
  const particles = Array.from({ length: 15 });
  return (
    <div className="particle-pattern" style={{ 
        "--speed": `${4 / speed}s`,
        transform: `scale(${intensity})` }}>
      {particles.map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
        ></div>
      ))}
    </div>
  );
}
