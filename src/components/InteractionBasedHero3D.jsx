import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useState, useEffect } from "react";
import Model from "./Model";

export default function InteractionBasedHero3D() {
    const [scrollY, setScrollY] = useState(0);
    const [speed, setSpeed] = useState(0.01);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;

            setScrollY(y);

            // rotation speed change
            setSpeed(0.01 + y * 0.00005);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    function CameraParallax({ scrollY }) {
        // access camera and mouse from useThree
        const { camera, mouse } = useThree();

        useFrame(() => {
            // mouse parallax
            camera.position.x = mouse.x * 0.5;
            camera.position.y = mouse.y * 0.5;

            // scroll-based camera zoom
            camera.position.z = 5 - scrollY * 0.002;

            // always look at the center
            camera.lookAt(0, 0, 0);
        });

        return null;
    }

    return (
        <div style={{ height: "200vh" }}>
            <Canvas
                style={{ background: "black" }}
                camera={{ position: [0, 0, 5] }}
            >
                {/* Lights */}
                {/* this light falls on the scene */}
                <ambientLight intensity={0.2} />

                {/* this light casts shadows from their sources , like shadow from x, y, z axis */}
                <spotLight
                    position={[0, 10, 2]}
                    angle={0.3}
                    intensity={5}
                    penumbra={0.8}
                />

                {/* Interactions */}
                <CameraParallax scrollY={scrollY} />
                <Model scrollSpeed={speed} />
            </Canvas>
        </div>
    );
}