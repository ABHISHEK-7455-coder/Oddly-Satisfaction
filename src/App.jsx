// import React from "react";
// import Animation from "./components/Animation";

// function App() {
//   return <Animation />;
// }

// export default App;


import React, { useState } from 'react';
import Animation from './components/Animation';
import './styles/App.css';

function App() {
  const [selectedAnimation, setSelectedAnimation] = useState(1);
  const [speed, setSpeed] = useState(1); // multiplier
  const [intensity, setIntensity] = useState(1); // scale / movement

  return (
    <div className="app-container">
      <h1>Oddly Satisfying Animations</h1>

      <div className="sliders">
        <label>
          Speed: {speed}x
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
          />
        </label>

        <label>
          Intensity: {intensity}x
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={intensity}
            onChange={(e) => setIntensity(e.target.value)}
          />
        </label>
      </div>

      <div className="button-container">
        {Array.from({ length: 10 }, (_, i) => (
          <button key={i} onClick={() => setSelectedAnimation(i + 1)}>
            Animation {i + 1}
          </button>
        ))}
      </div>

      <Animation
        selected={selectedAnimation}
        speed={speed}
        intensity={intensity}
      />
    </div>
  );
}

export default App;
