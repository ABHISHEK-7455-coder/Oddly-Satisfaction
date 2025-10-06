import React, { useState } from "react";
import Animation from "./components/Animation";
import "./styles/Animation.css";

function App() {
    const [selected, setSelected] = useState(1);
    const [speed, setSpeed] = useState(1);
    const [intensity, setIntensity] = useState(1);

    return (
        <div className="app-container">
            <h1>Oddly Satisfying Animation Generator ✨</h1>

            <div className="button-container">
                {["Blob", "Wave", "Spiral", "Particle", "Fluid", "PulseRing", "SwirlMotion", "GeometricBounce", "HexFlow", "BouncingParticle"].map((name, i) => (
                    <button
                        key={i}
                        className={selected === i + 1 ? "active" : ""}
                        onClick={() => setSelected(i + 1)}
                    >
                        {name}
                    </button>
                ))}
            </div>

            <div className="controls" style={{display:"flex", justifyContent:"center", gap:"50px"}}>
                <label>
                    Speed:{" "}
                    <input
                        type="range"
                        min="0.5"
                        max="3"
                        step="0.1"
                        value={speed}
                        onChange={(e) => setSpeed(e.target.value)}
                    />
                </label>
                <label>
                    Intensity:{" "}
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

            <Animation selected={selected} speed={speed} intensity={intensity} />
        </div>
    );
}

export default App;
