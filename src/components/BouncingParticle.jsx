import React, { useRef, useEffect, useState } from "react";
import "../styles/BouncingParticle.css";

const PARTICLE_COUNT = 10;
const CONTAINER_SIZE = 600;

const BouncingParticles = () => {
    const containerRef = useRef(null);
    const [particles, setParticles] = useState([]);

    // Initialize particles
    useEffect(() => {
        const initialParticles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            initialParticles.push({
                x: Math.random() * CONTAINER_SIZE,
                y: Math.random() * CONTAINER_SIZE,
                vx: (Math.random() - 0.5) * 2, // velocity x
                vy: (Math.random() - 0.5) * 2, // velocity y
                size: 6 + Math.random() * 8,
            });
        }
        setParticles(initialParticles);
    }, []);

    // Animate particles
    useEffect(() => {
        let animationFrame;

        const animate = () => {
            setParticles(prevParticles =>
                prevParticles.map(p => {
                    let { x, y, vx, vy, size } = p;

                    x += vx;
                    y += vy;

                    // Bounce off edges
                    if (x <= 0 || x >= CONTAINER_SIZE - size) vx = -vx;
                    if (y <= 0 || y >= CONTAINER_SIZE - size) vy = -vy;

                    return { x, y, vx, vy, size };
                })
            );
            animationFrame = requestAnimationFrame(animate);
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, []);

    return (
        <div
            ref={containerRef}
            className="bouncing-container"
            style={{ width: CONTAINER_SIZE, height: CONTAINER_SIZE }}
        >
            {particles.map((p, idx) => (
                <div
                    key={idx}
                    className="particle"
                    style={{
                        width: p.size,
                        height: p.size,
                        transform: `translate(${p.x}px, ${p.y}px)`,
                    }}
                />
            ))}
        </div>
    );
};

export default BouncingParticles;
