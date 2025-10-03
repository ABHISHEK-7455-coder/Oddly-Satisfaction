// import React, { useEffect, useState } from "react";
// import "../styles/Animation.css"; // CSS ab styles folder me hai

// const Animation = () => {
//   const numberOfShapes = 6;
//   const [shapes, setShapes] = useState(
//     Array.from({ length: numberOfShapes }, () => generateRandomShape())
//   );

//   function generateRandomShape() {
//     return {
//       borderRadius: `${Math.random() * 100}% ${Math.random() * 100}% ${Math.random() * 100}% ${Math.random() * 100}%`,
//       size: 100 + Math.random() * 150,
//       rotate: Math.random() * 360,
//       color: `hsl(${Math.random() * 360}, 70%, 60%)`,
//       x: Math.random() * 80,
//       y: Math.random() * 80,
//     };
//   }

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setShapes(prev => prev.map(() => generateRandomShape()));
//     }, 1500);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="animation-container">
//       {shapes.map((shape, index) => (
//         <div
//           key={index}
//           className="morph-shape"
//           style={{
//             borderRadius: shape.borderRadius,
//             width: shape.size,
//             height: shape.size,
//             backgroundColor: shape.color,
//             transform: `rotate(${shape.rotate}deg) translate(${shape.x}%, ${shape.y}%)`,
//           }}
//         ></div>
//       ))}
//     </div>
//   );
// };

// export default Animation;

import React from 'react';
import '../styles/Animation.css';
import Particle from './Particle';

function Animation({ selected, speed, intensity }) {
  // Calculate animation duration (base 3s / speed)
  const duration = `${3 / speed}s`;

  return (
    <div className="animation-container">
      {/* Particles */}
      <Particle count={10} />

      {/* Main blobs */}
      <div
        className={`animation animation-pattern-${selected}`}
        style={{
          '--anim-duration': duration,   // ✅ CSS variable for speed
          transform: `scale(${intensity})`
        }}
      >
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
    </div>
  );
}

export default Animation;
