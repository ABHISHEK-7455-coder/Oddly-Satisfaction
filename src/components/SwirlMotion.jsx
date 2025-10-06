import React from "react";
import "../styles/SwirlMotion.css";

const SwirlMotion = ({speed, intensity}) => <div className="swirl-pattern"
style={{
    "--speed": `${3 / speed}s`,
        transform: `scale(${intensity})`
}}></div>;

export default SwirlMotion;
