import React from "react";
import "../styles/PulseRings.css";

const PulseRings = ({speed, intensity}) => (
  <div className="pulse-pattern">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="ring" style={{ animationDelay: `${i * 0.5}s`,
    "--speed": `${3 / speed}s`,
        transform: `scale(${intensity})` }}></div>
    ))}
  </div>
);

export default PulseRings;
