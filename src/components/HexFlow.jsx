import React from "react";
import "../styles/HexFlow.css";

const HexFlow = () => (
  <div className="hex-pattern">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="hex" style={{ animationDelay: `${i * 0.3}s` }}></div>
    ))}
  </div>
);

export default HexFlow;
