import React from "react";
import "../styles/BlobPattern.css";

export default function BlobPattern({ speed, intensity }) {
  return (
    <div
      className="blob-pattern"
      style={{
        "--speed": `${3 / speed}s`,
        transform: `scale(${intensity})`
      }}
    >
      <div className="blob"></div>
      <div className="blob"></div>
      <div className="blob"></div>
    </div>
  );
}
