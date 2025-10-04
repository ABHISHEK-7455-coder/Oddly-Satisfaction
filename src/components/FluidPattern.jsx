import React from "react";
import "../styles/FluidPattern.css";

export default function FluidPattern({ speed, intensity }) {
  return (
    <div
      className="fluid-pattern"
      style={{
        "--speed": `${5 / speed}s`,
        transform: `scale(${intensity})`
      }}
    >
      <div className="fluid"></div>
      <div className="fluid"></div>
    </div>
  );
}
