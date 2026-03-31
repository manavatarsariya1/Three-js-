import { useState, useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function Model({ scrollSpeed }) {
  const { scene } = useGLTF("/models/Pouch_IAj_36kZSo5Q9PThFt7XZ.glb");
  const ref = useRef();

  const [hovered, setHovered] = useState(false);

  // 🔥 Click → random color
  const handleClick = () => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.color.set(Math.random() * 0xffffff);
      }
    });
  };

  // 🔥 Glow effect on hover
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.emissive.set(
          hovered ? "#00ffff" : "#000000"
        );
      }
    });
  }, [hovered]);

  useFrame((state) => {
    const { mouse } = state;

    // 🔥 rotation (scroll based)
    ref.current.rotation.y += scrollSpeed;

    // 🔥 hover scale
    const target = hovered ? 16 : 14;
    ref.current.scale.set(target, target, target);

    // 🔥 floating
    ref.current.position.y =
      Math.sin(state.clock.elapsedTime) * 0.2;

    // 🔥 mouse tilt
    ref.current.rotation.x =
      mouse.y * 0.3;
    ref.current.rotation.z =
      mouse.x * 0.3;
  });

  return (
    // attach event handlers for hover and click
    <primitive
      ref={ref}
      object={scene}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
    />
  );
}