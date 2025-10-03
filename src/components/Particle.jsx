import React from 'react';
import '../styles/Particle.css';

function Particle({ count }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="particle"></div>
      ))}
    </>
  );
}

export default Particle;
