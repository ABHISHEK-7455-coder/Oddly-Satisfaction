import React from "react";
import "../styles/GeometricBounce.css";

const GeometricBounce = ({speed, intensity}) => (
  <div className="geo-pattern">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="box" style={{ animationDelay: `${i * 0.2}s`,
    "--speed": `${3 / speed}s`,
        transform: `scale(${intensity})` }}></div>
    ))}
  </div>
);

export default GeometricBounce;
