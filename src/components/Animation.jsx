import React from "react";
import BlobPattern from "./BlobPattern";
import WavePattern from "./WavePattern";
import SpiralPattern from "./SpiralPattern";
import ParticlePattern from "./ParticlePattern";
import FluidPattern from "./FluidPattern";
import PulseRings from "./PulseRings";
import SwirlMotion from "./SwirlMotion";
import GeometricBounce from "./GeometricBounce";
import HexFlow from "./HexFlow";
import BouncingParticles from "./BouncingParticle";
import "../styles/Animation.css";

function Animation({ selected, speed, intensity }) {
    return (
        <div className="animation-container">
            {selected === 1 && <BlobPattern speed={speed} intensity={intensity} />}
            {selected === 2 && <WavePattern speed={speed} intensity={intensity} />}
            {selected === 3 && <SpiralPattern speed={speed} intensity={intensity} />}
            {selected === 4 && <ParticlePattern speed={speed} intensity={intensity} />}
            {selected === 5 && <FluidPattern speed={speed} intensity={intensity} />}
            {selected === 6 && <PulseRings speed={speed} intensity={intensity} />}
            {selected === 7 && <SwirlMotion speed={speed} intensity={intensity} />}
            {selected === 8 && <GeometricBounce speed={speed} intensity={intensity} />}
            {selected === 9 && <HexFlow speed={speed} intensity={intensity} />}
            {selected === 10 && <BouncingParticles speed={speed} intensity={intensity} />}
        </div>
    );
}

export default Animation;
