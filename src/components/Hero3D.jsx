import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";
import { useRef } from "react";

function Model() {
    const { scene } = useGLTF("/models/Pouch_IAj_36kZSo5Q9PThFt7XZ.glb");
    const ref = useRef();

    useFrame((state) => {
        const { mouse } = state;

        // rotation
        ref.current.rotation.z += 0.01;
        // console.log(mouse);

        // floating
        // ref.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;

    });
    return <primitive ref={ref} object={scene} scale={14} />;
}

export default function Hero3D() {
    return (
        <div style={{ height: "100vh", width: "100%" }}>
            <Canvas
                style={{ background: "black" }}
                camera={{ position: [0, 0, 5] }}
            >
                <ambientLight intensity={0.4} />
                
                <directionalLight position={[0, 0, 3]} intensity={1} />
                <spotLight
                    position={[0, 5, 0]}
                    angle={10}
                    intensity={10}
                    penumbra={0.7}
                    color="white"
                />
                 <axesHelper args={[5]} />
                <Model />
                <OrbitControls enableZoom={false} />
            </Canvas>
        </div>
    );
}