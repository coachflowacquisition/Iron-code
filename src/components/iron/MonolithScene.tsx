import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Monolith({ lowPower }: { lowPower: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.16;
    const { x, y } = state.pointer;
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, -y * 0.18, 0.05);
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, x * 0.25, 0.05);
  });

  return (
    <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.5}>
      <mesh ref={mesh} castShadow receiveShadow>
        <boxGeometry args={[1.15, 3.6, 1.15, 1, 1, 1]} />
        <meshStandardMaterial
          color="#8c9094"
          metalness={1}
          roughness={lowPower ? 0.35 : 0.18}
          envMapIntensity={1.15}
        />
      </mesh>
    </Float>
  );
}

function Fragments() {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        pos: [
          Math.sin(i * 2.4) * (2.2 + (i % 4) * 0.5),
          Math.cos(i * 1.7) * 2.1,
          -1.5 - (i % 5) * 0.8,
        ] as [number, number, number],
        rot: [i * 0.7, i * 1.3, i * 0.4] as [number, number, number],
        s: 0.06 + (i % 5) * 0.035,
      })),
    [],
  );

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} rotation={it.rot}>
          <octahedronGeometry args={[it.s, 0]} />
          <meshStandardMaterial color="#b8bcc0" metalness={1} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export default function MonolithScene({ lowPower = false }: { lowPower?: boolean }) {
  return (
    <Canvas
      dpr={lowPower ? 1 : [1, 1.75]}
      gl={{ antialias: !lowPower, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.5], fov: 38 }}
    >
      <color attach="background" args={["#0a0a0b"]} />
      <fog attach="fog" args={["#0a0a0b", 6, 14]} />
      <ambientLight intensity={0.22} />
      <spotLight position={[5, 7, 4]} angle={0.5} penumbra={1} intensity={90} color="#dfe4e8" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#b1181f" />
      <Monolith lowPower={lowPower} />
      {!lowPower && <Fragments />}
      <Environment preset="city" />
    </Canvas>
  );
}
