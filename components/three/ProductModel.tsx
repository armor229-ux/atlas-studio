"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

/**
 * Procedural 3D model for one Zina product — built in code, no downloaded
 * GLB file. `kind` is the product's booking key (bag, sunglasses, watch,
 * sneakers, candle, perfume). `color` is the swatch hex; the metal trim
 * stays gold so the model always reads as Zina.
 */
export function ProductModel({
  kind,
  color,
  autoRotate = true,
  rotationY = 0,
}: {
  kind: string;
  color: string;
  autoRotate?: boolean;
  rotationY?: number;
}) {
  const ref = useRef<Group>(null);
  useFrame((_, delta) => {
    if (autoRotate && ref.current) ref.current.rotation.y += delta * 0.35;
  });
  return (
    <group ref={ref} rotation={[0, rotationY, 0]} position={[0, -0.4, 0]}>
      {kind === "bag" && (
        <group>
          <mesh position={[0, 0.55, 0]}><boxGeometry args={[1.7, 1.15, 0.55]} /><meshStandardMaterial color={color} roughness={0.4} metalness={0.1} /></mesh>
          <mesh position={[0, 0.95, 0.02]}><boxGeometry args={[1.7, 0.35, 0.58]} /><meshStandardMaterial color="#8a6d1f" roughness={0.4} /></mesh>
          <mesh position={[0, 1.45, 0]} rotation={[0, 0, 0]}><torusGeometry args={[0.45, 0.06, 12, 32, Math.PI]} /><meshStandardMaterial color="#b88e2f" roughness={0.25} metalness={0.7} /></mesh>
          <mesh position={[0, 0.75, 0.3]}><boxGeometry args={[0.16, 0.16, 0.05]} /><meshStandardMaterial color="#b88e2f" roughness={0.25} metalness={0.7} /></mesh>
        </group>
      )}
      {kind === "sunglasses" && (
        <group>
          <mesh position={[-0.45, 0.6, 0]}><boxGeometry args={[0.75, 0.5, 0.1]} /><meshStandardMaterial color={color} roughness={0.15} metalness={0.4} /></mesh>
          <mesh position={[0.45, 0.6, 0]}><boxGeometry args={[0.75, 0.5, 0.1]} /><meshStandardMaterial color={color} roughness={0.15} metalness={0.4} /></mesh>
          <mesh position={[0, 0.72, 0]}><boxGeometry args={[0.2, 0.08, 0.08]} /><meshStandardMaterial color="#b88e2f" roughness={0.25} metalness={0.7} /></mesh>
          <mesh position={[-0.9, 0.6, -0.15]} rotation={[0, 0.5, 0]}><boxGeometry args={[0.08, 0.08, 0.7]} /><meshStandardMaterial color={color} roughness={0.4} /></mesh>
          <mesh position={[0.9, 0.6, -0.15]} rotation={[0, -0.5, 0]}><boxGeometry args={[0.08, 0.08, 0.7]} /><meshStandardMaterial color={color} roughness={0.4} /></mesh>
        </group>
      )}
      {kind === "watch" && (
        <group>
          <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.55, 0.55, 0.22, 48]} /><meshStandardMaterial color={color} roughness={0.2} metalness={0.5} /></mesh>
          <mesh position={[0, 0.6, 0.13]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.45, 0.45, 0.05, 48]} /><meshStandardMaterial color="#f5f2ec" roughness={0.3} /></mesh>
          <mesh position={[0, 0.6, 0.16]}><boxGeometry args={[0.05, 0.3, 0.02]} /><meshStandardMaterial color="#3a3a3a" /></mesh>
          <mesh position={[0, 0.6, 0.16]}><boxGeometry args={[0.3, 0.05, 0.02]} /><meshStandardMaterial color="#3a3a3a" /></mesh>
          <mesh position={[0, 1.35, 0]}><boxGeometry args={[0.42, 0.5, 0.14]} /><meshStandardMaterial color={color} roughness={0.5} /></mesh>
          <mesh position={[0, -0.15, 0]}><boxGeometry args={[0.42, 0.5, 0.14]} /><meshStandardMaterial color={color} roughness={0.5} /></mesh>
          <mesh position={[0.58, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.1, 16]} /><meshStandardMaterial color="#b88e2f" roughness={0.25} metalness={0.7} /></mesh>
        </group>
      )}
      {kind === "sneakers" && (
        <group>
          <mesh position={[0, 0.12, 0]}><boxGeometry args={[1.9, 0.22, 0.85]} /><meshStandardMaterial color="#f5f2ec" roughness={0.5} /></mesh>
          <mesh position={[-0.1, 0.5, 0]}><boxGeometry args={[1.5, 0.55, 0.8]} /><meshStandardMaterial color={color} roughness={0.45} /></mesh>
          <mesh position={[0.75, 0.35, 0]} rotation={[0, 0, -0.35]}><boxGeometry args={[0.7, 0.4, 0.78]} /><meshStandardMaterial color={color} roughness={0.45} /></mesh>
          <mesh position={[0.15, 0.82, 0]} rotation={[0, 0, 0.15]}><boxGeometry args={[0.5, 0.12, 0.5]} /><meshStandardMaterial color="#f5f2ec" roughness={0.5} /></mesh>
          <mesh position={[-0.55, 0.62, 0.42]}><boxGeometry args={[0.7, 0.06, 0.02]} /><meshStandardMaterial color="#b88e2f" roughness={0.3} metalness={0.5} /></mesh>
        </group>
      )}
      {kind === "candle" && (
        <group>
          <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.55, 0.5, 0.9, 48]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
          <mesh position={[0, 0.95, 0]}><cylinderGeometry args={[0.5, 0.5, 0.06, 48]} /><meshStandardMaterial color="#f5efe3" roughness={0.4} /></mesh>
          <mesh position={[0, 1.05, 0]}><cylinderGeometry args={[0.02, 0.02, 0.14, 8]} /><meshStandardMaterial color="#3a3a3a" /></mesh>
          <mesh position={[0, 1.25, 0]}><coneGeometry args={[0.09, 0.28, 16]} /><meshStandardMaterial color="#f4b942" emissive="#f4b942" emissiveIntensity={0.9} /></mesh>
        </group>
      )}
      {kind === "perfume" && (
        <group>
          <mesh position={[0, 0.6, 0]}><boxGeometry args={[0.95, 1.2, 0.42]} /><meshStandardMaterial color={color} roughness={0.1} metalness={0.2} transparent opacity={0.85} /></mesh>
          <mesh position={[0, 1.28, 0]}><cylinderGeometry args={[0.14, 0.14, 0.18, 24]} /><meshStandardMaterial color="#b88e2f" roughness={0.25} metalness={0.7} /></mesh>
          <mesh position={[0, 1.5, 0]}><boxGeometry args={[0.4, 0.28, 0.4]} /><meshStandardMaterial color="#3a3a3a" roughness={0.3} /></mesh>
          <mesh position={[0, 0.6, 0.23]}><boxGeometry args={[0.5, 0.7, 0.02]} /><meshStandardMaterial color="#f5f2ec" roughness={0.4} /></mesh>
        </group>
      )}
    </group>
  );
}
