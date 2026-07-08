import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";

function Molecule() {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.rotation.x += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {/* center */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial emissive="#38bdf8" emissiveIntensity={2} />
      </mesh>

      {/* atoms */}
      {[
        [2, 0, 0],
        [-2, 0, 0],
        [0, 2, 0],
        [0, -2, 0],
        [0, 0, 2],
      ].map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial emissive="#2dd4bf" emissiveIntensity={2} />
        </mesh>
      ))}
    </group>
  );
}

export default function MoleculeOrb() {
  return (
    <div className="w-full h-[500px]">
      <Canvas camera={{ position: [0, 0, 7] }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={4} />
        <Molecule />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
      </Canvas>
    </div>
  );
}