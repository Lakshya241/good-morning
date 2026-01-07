"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, Float } from "@react-three/drei"
import { useRef, useEffect } from "react"
import type * as THREE from "three"

function SunOrb() {
  const groupRef = useRef<THREE.Group>(null)

  useEffect(() => {
    if (groupRef.current) {
      const interval = setInterval(() => {
        if (groupRef.current) {
          groupRef.current.rotation.x += 0.003
          groupRef.current.rotation.y += 0.005
        }
      }, 16)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <group ref={groupRef}>
      {/* Main sun sphere */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial
          emissive="#fbbf24"
          emissiveIntensity={1.5}
          color="#fbbf24"
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      {/* Outer glow */}
      <mesh scale={1.3}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.4} wireframe={false} />
      </mesh>

      {/* Ring around sun */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.8, 0.3, 32, 100]} />
        <meshStandardMaterial
          color="#fca5a5"
          emissive="#fbbf24"
          emissiveIntensity={0.8}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

function FloatingCube() {
  const meshRef = useRef<THREE.Mesh>(null)

  useEffect(() => {
    if (meshRef.current) {
      const interval = setInterval(() => {
        if (meshRef.current) {
          meshRef.current.rotation.x += 0.008
          meshRef.current.rotation.y += 0.012
        }
      }, 16)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <boxGeometry args={[1.2, 1.2, 1.2]} />
      <meshStandardMaterial
        color="#f97316"
        emissive="#fbbf24"
        emissiveIntensity={0.5}
        metalness={0.6}
        roughness={0.3}
        wireframe={false}
      />
    </mesh>
  )
}

export default function Scene3D() {
  return (
    <Canvas className="w-full h-full" dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls autoRotate autoRotateSpeed={4} enableZoom={false} enablePan={false} dampingFactor={0.05} />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#fbbf24" />
      <pointLight position={[-10, -10, 5]} intensity={0.5} color="#f97316" />

      {/* Scene content */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <SunOrb />
      </Float>

      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.3} position={[-3, -2, 0]}>
        <FloatingCube />
      </Float>

      <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.4} position={[3, 2, -2]}>
        <mesh>
          <dodecahedronGeometry args={[0.8]} />
          <meshStandardMaterial
            color="#fca5a5"
            emissive="#fbbf24"
            emissiveIntensity={0.6}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      </Float>

      {/* Environment */}
      <Environment preset="sunset" />
    </Canvas>
  )
}
