"use client";

/**
 * Procedural 3D model for one Dar Zellij dish — built in code, no
 * downloaded GLB file. `kind` is derived from the dish name in
 * DemoClient (soup, salad, pastry, pie, tagine, couscous, fish, tea,
 * cream). Brass/gold trim keeps every dish in Dar's dark-luxury style.
 */
export function DarDishModel({ kind }: { kind: string }) {
  const brass = "#c9a227";
  const plate = "#f5f2ec";
  switch (kind) {
    case "soup": // Harira — bowl of orange-red soup with dates
      return (
        <group>
          <mesh position={[0, 0.18, 0]}><cylinderGeometry args={[0.5, 0.32, 0.32, 32]} /><meshStandardMaterial color={plate} roughness={0.35} /></mesh>
          <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.44, 32]} /><meshStandardMaterial color="#c65a1e" roughness={0.25} /></mesh>
          <mesh position={[0.18, 0.38, 0.1]}><sphereGeometry args={[0.09, 16, 16]} /><meshStandardMaterial color="#5a2d12" roughness={0.5} /></mesh>
          <mesh position={[-0.15, 0.38, -0.08]}><sphereGeometry args={[0.08, 16, 16]} /><meshStandardMaterial color="#5a2d12" roughness={0.5} /></mesh>
        </group>
      );
    case "salad": // Zaalouk — bowl of aubergine/tomato with herbs
      return (
        <group>
          <mesh position={[0, 0.18, 0]}><cylinderGeometry args={[0.5, 0.32, 0.32, 32]} /><meshStandardMaterial color={plate} roughness={0.35} /></mesh>
          <mesh position={[0, 0.36, 0]}><sphereGeometry args={[0.42, 24, 16]} scale={[1, 0.45, 1]} /><meshStandardMaterial color="#7a3b1e" roughness={0.4} /></mesh>
          <mesh position={[0.15, 0.52, 0.1]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#2e7d4f" roughness={0.4} /></mesh>
          <mesh position={[-0.18, 0.5, -0.05]}><sphereGeometry args={[0.07, 12, 12]} /><meshStandardMaterial color="#c0392b" roughness={0.4} /></mesh>
        </group>
      );
    case "pastry": // Briouates — golden fried triangles
      return (
        <group>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[-0.3 + i * 0.3, 0.28, (i % 2) * 0.18 - 0.09]} rotation={[0, (i - 1) * 0.5, 0.15]}>
              <coneGeometry args={[0.16, 0.5, 4]} />
              <meshStandardMaterial color="#d99a2b" roughness={0.45} />
            </mesh>
          ))}
          <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.55, 0.55, 0.08, 32]} /><meshStandardMaterial color={plate} roughness={0.35} /></mesh>
        </group>
      );
    case "pie": // Pastilla — round golden pie, almond lattice
      return (
        <group>
          <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.52, 0.52, 0.28, 32]} /><meshStandardMaterial color="#e8b64c" roughness={0.4} /></mesh>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, 0.32, 0]} rotation={[0, (i * Math.PI) / 3, 0]}>
              <boxGeometry args={[1.0, 0.03, 0.08]} />
              <meshStandardMaterial color={brass} roughness={0.3} metalness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 0.34, 0]}><sphereGeometry args={[0.09, 12, 12]} /><meshStandardMaterial color="#f5efe3" roughness={0.5} /></mesh>
        </group>
      );
    case "couscous": // Couscous — pale mound with vegetables
      return (
        <group>
          <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.55, 0.55, 0.08, 32]} /><meshStandardMaterial color={plate} roughness={0.35} /></mesh>
          <mesh position={[0, 0.32, 0]}><coneGeometry args={[0.48, 0.55, 32]} /><meshStandardMaterial color="#e8d9a8" roughness={0.6} /></mesh>
          <mesh position={[0.2, 0.55, 0.12]}><sphereGeometry args={[0.09, 12, 12]} /><meshStandardMaterial color="#c0392b" roughness={0.4} /></mesh>
          <mesh position={[-0.18, 0.5, 0.1]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#e67e22" roughness={0.4} /></mesh>
          <mesh position={[0, 0.58, -0.15]}><sphereGeometry args={[0.08, 12, 12]} /><meshStandardMaterial color="#2e7d4f" roughness={0.4} /></mesh>
        </group>
      );
    case "fish": // Grilled sea bass — silver fish on a plate
      return (
        <group>
          <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.58, 0.58, 0.08, 32]} /><meshStandardMaterial color={plate} roughness={0.35} /></mesh>
          <mesh position={[0, 0.22, 0]} scale={[1.6, 0.45, 0.55]}><sphereGeometry args={[0.32, 24, 16]} /><meshStandardMaterial color="#9fb4c0" roughness={0.3} metalness={0.5} /></mesh>
          <mesh position={[0.55, 0.22, 0]} rotation={[0, 0, -0.6]}><coneGeometry args={[0.14, 0.3, 4]} /><meshStandardMaterial color="#7d94a3" roughness={0.3} metalness={0.5} /></mesh>
          <mesh position={[0, 0.38, 0]}><sphereGeometry args={[0.07, 12, 12]} /><meshStandardMaterial color="#2e7d4f" roughness={0.4} /></mesh>
        </group>
      );
    case "tea": // Mint tea — amber glass + mint
      return (
        <group>
          <mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.55, 0.55, 0.08, 32]} /><meshStandardMaterial color={plate} roughness={0.35} /></mesh>
          <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.2, 0.16, 0.55, 24]} /><meshStandardMaterial color="#d99a2b" roughness={0.15} transparent opacity={0.85} /></mesh>
          <mesh position={[0, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.18, 24]} /><meshStandardMaterial color="#b06a12" roughness={0.2} /></mesh>
          <mesh position={[0.28, 0.55, 0.05]} rotation={[0, 0, 0.4]}><boxGeometry args={[0.05, 0.3, 0.12]} /><meshStandardMaterial color="#2e7d4f" roughness={0.5} /></mesh>
        </group>
      );
    case "cream": // Orange blossom crème — white ramekin
      return (
        <group>
          <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.42, 0.32, 0.38, 32]} /><meshStandardMaterial color={plate} roughness={0.3} /></mesh>
          <mesh position={[0, 0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.38, 32]} /><meshStandardMaterial color="#f7ead0" roughness={0.4} /></mesh>
          <mesh position={[0, 0.44, 0]}><sphereGeometry args={[0.08, 12, 12]} scale={[1, 0.5, 1]} /><meshStandardMaterial color="#f4b942" roughness={0.4} /></mesh>
          <mesh position={[0.15, 0.44, 0.08]}><sphereGeometry args={[0.05, 10, 10]} /><meshStandardMaterial color="#e8a0a0" roughness={0.4} /></mesh>
        </group>
      );
    default: // Tagine — wide base + brass cone lid
      return (
        <group>
          <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.52, 0.4, 0.26, 32]} /><meshStandardMaterial color="#8a5a2b" roughness={0.45} /></mesh>
          <mesh position={[0, 0.55, 0]}><coneGeometry args={[0.5, 0.6, 32]} /><meshStandardMaterial color={brass} roughness={0.3} metalness={0.6} /></mesh>
          <mesh position={[0, 0.88, 0]}><sphereGeometry args={[0.07, 12, 12]} /><meshStandardMaterial color={brass} roughness={0.3} metalness={0.6} /></mesh>
        </group>
      );
  }
}
