import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Float, Line } from '@react-three/drei';
import * as THREE from 'three';

const StructuralGrid = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse, viewport } = useThree();

  // Create a grid of structural points and lines
  const size = 20;
  const divisions = 10;
  const step = size / divisions;

  const points = useMemo(() => {
    const p = [];
    for (let x = -size / 2; x <= size / 2; x += step) {
      for (let y = -size / 2; y <= size / 2; y += step) {
        for (let z = -size / 2; z <= size / 2; z += step) {
          // Create a stylized building shape with core and wings
          const isCore = Math.abs(x) < 3 && Math.abs(z) < 3;
          const isWing = (Math.abs(x) < 8 && Math.abs(z) < 2) || (Math.abs(x) < 2 && Math.abs(z) < 8);
          
          if ((isCore && y > -8 && y < 8) || (isWing && y > -8 && y < 2)) {
             p.push(x, y, z);
          }
        }
      }
    }
    return new Float32Array(p);
  }, [size, step]);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Constant slow rotation
    groupRef.current.rotation.y += 0.0005;
    
    // Parallax effect based on mouse
    const targetX = (mouse.x * viewport.width) / 100;
    const targetY = (mouse.y * viewport.height) / 100;
    
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);

    // Tilt effect
    const targetRotationX = -mouse.y * 0.15;
    const targetRotationY = mouse.x * 0.15;
    
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
  });

  return (
    <group ref={groupRef}>
      {/* Structural Points - Nodes */}
      <Points positions={points}>
        <PointMaterial
          transparent
          color="#10b981"
          size={0.1}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>

      {/* Main Building Volume Wireframe */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 16, 6]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.15} />
      </mesh>

      {/* Floor Plates */}
      {Array.from({ length: 8 }).map((_, i) => (
        <group key={i} position={[0, -8 + i * 2, 0]}>
          <mesh>
            <boxGeometry args={[14, 0.02, 14]} />
            <meshBasicMaterial color="#10b981" transparent opacity={0.08} />
          </mesh>
          <mesh>
            <boxGeometry args={[14, 0.02, 14]} />
            <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.2} />
          </mesh>
        </group>
      ))}

      {/* Vertical Structural Columns */}
      {[-6, -2, 2, 6].map((x) => 
        [-6, -2, 2, 6].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0, z]}>
            <boxGeometry args={[0.05, 16, 0.05]} />
            <meshBasicMaterial color="#10b981" transparent opacity={0.3} />
          </mesh>
        ))
      )}

      {/* Ground Grid */}
      <gridHelper args={[40, 20, "#10b981", "#10b981"]} position={[0, -8.1, 0]} material-opacity={0.2} material-transparent />
    </group>
  );
};

export const BIMBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-10] pointer-events-none opacity-60">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <StructuralGrid />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          {/* Floating elements to add depth */}
          <mesh position={[-10, 5, -5]}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.1} />
          </mesh>
          <mesh position={[12, -8, -2]}>
            <tetrahedronGeometry args={[1.5, 0]} />
            <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.1} />
          </mesh>
        </Float>
      </Canvas>
      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-40" />
    </div>
  );
};
