import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Text, Html } from '@react-three/drei'
import * as THREE from 'three'

const geometries = [
  { type: 'octahedron', args: [0.8] },
  { type: 'icosahedron', args: [0.7, 0] },
  { type: 'dodecahedron', args: [0.7, 0] },
  { type: 'torus', args: [0.5, 0.2, 16, 32] },
]

const FloatingObject = ({ section, index, isActive, onClick, isLoading }) => {
  const meshRef = useRef()
  const glowRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  const geometry = geometries[index % geometries.length]

  useFrame((state) => {
    if (meshRef.current) {
      // Continuous rotation
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01

      // Scale on hover
      const targetScale = hovered ? 1.2 : 1
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      )
    }

    if (glowRef.current) {
      // Pulse effect
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1
      glowRef.current.scale.setScalar(pulse * 1.5)
    }
  })

  const getGeometry = () => {
    switch (geometry.type) {
      case 'octahedron':
        return <octahedronGeometry args={geometry.args} />
      case 'icosahedron':
        return <icosahedronGeometry args={geometry.args} />
      case 'dodecahedron':
        return <dodecahedronGeometry args={geometry.args} />
      case 'torus':
        return <torusGeometry args={geometry.args} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }

  if (isLoading) return null

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
      position={section.position}
    >
      <group>
        {/* Glow sphere */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshBasicMaterial
            color={section.color}
            transparent
            opacity={hovered ? 0.2 : 0.1}
          />
        </mesh>

        {/* Main shape */}
        <mesh
          ref={meshRef}
          onClick={onClick}
          onPointerOver={() => {
            setHovered(true)
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            setHovered(false)
            document.body.style.cursor = 'default'
          }}
        >
          {getGeometry()}
          <meshStandardMaterial
            color={section.color}
            metalness={0.8}
            roughness={0.2}
            emissive={section.color}
            emissiveIntensity={hovered ? 0.5 : 0.2}
          />
        </mesh>

        {/* Wireframe overlay */}
        <mesh>
          {getGeometry()}
          <meshBasicMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.1}
          />
        </mesh>

        {/* Label */}
        <Html
          position={[0, -1.2, 0]}
          center
          distanceFactor={8}
          zIndexRange={[0, 10]}
          style={{
            transition: 'all 0.3s',
            opacity: hovered ? 1 : 0.7,
            transform: `scale(${hovered ? 1.1 : 1})`,
          }}
        >
          <div 
            className="px-3 py-1 rounded-full glass text-white text-sm font-medium whitespace-nowrap"
            style={{ 
              borderColor: section.color,
              boxShadow: hovered ? `0 0 20px ${section.color}50` : 'none'
            }}
          >
            {section.label}
          </div>
        </Html>
      </group>
    </Float>
  )
}

export default FloatingObject
