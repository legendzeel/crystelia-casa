"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function ResinSculpture({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = t * 0.15 + mouse.current.x * 0.35;
    group.current.rotation.x = Math.sin(t * 0.2) * 0.1 + mouse.current.y * 0.2;
    group.current.position.y = Math.sin(t * 0.6) * 0.08;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={group}>
        <mesh castShadow>
          <torusKnotGeometry args={[0.85, 0.28, 180, 32]} />
          <MeshTransmissionMaterial
            backside
            samples={6}
            resolution={256}
            transmission={0.95}
            roughness={0.12}
            thickness={1.2}
            ior={1.45}
            chromaticAberration={0.06}
            anisotropy={0.2}
            color="#E8D5A3"
            attenuationColor="#C8A24D"
            attenuationDistance={0.8}
          />
        </mesh>
        <mesh position={[0.3, 0.4, -0.2]} scale={0.35}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#C8A24D"
            metalness={0.9}
            roughness={0.2}
            emissive="#9B7A2E"
            emissiveIntensity={0.15}
          />
        </mesh>
        <mesh position={[-0.5, -0.3, 0.3]} scale={0.2}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#E5C97A"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Particles3D() {
  const ref = useRef<THREE.Points>(null);
  const count = 80;
  const positions = useRef(new Float32Array(count * 3));

  if (positions.current[0] === 0 && positions.current[1] === 0) {
    for (let i = 0; i < count; i++) {
      positions.current[i * 3] = (Math.random() - 0.5) * 6;
      positions.current[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions.current[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
  }

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#C8A24D"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroSculpture() {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 z-0"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouse.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        };
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 2]} intensity={1.2} color="#fff8e7" />
        <pointLight position={[-3, 2, 1]} intensity={0.6} color="#C8A24D" />
        <Suspense fallback={null}>
          <ResinSculpture mouse={mouse} />
          <Particles3D />
          <Environment preset="city" environmentIntensity={0.4} />
        </Suspense>
      </Canvas>
    </div>
  );
}
