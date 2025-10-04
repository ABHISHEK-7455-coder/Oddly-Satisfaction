import React from "react";
import "../styles/GeometricBounce.css";

const GeometricBounce = () => (
  <div className="geo-pattern">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="box" style={{ animationDelay: `${i * 0.2}s` }}></div>
    ))}
  </div>
);

export default GeometricBounce;
