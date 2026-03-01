import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { 
  Float, 
  Stars, 
  Environment,
  MeshDistortMaterial,
  Sparkles,
  Cloud
} from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, DepthOfField, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import FloatingObject from './FloatingObject'
import { sceneConfig } from '../data/portfolio'

// Nebula cloud component for atmosphere
const NebulaCloud = ({ position, color, opacity = 0.15 }) => {
  return (
    <Cloud
      position={position}
      opacity={opacity}
      speed={0.1}
      width={15}
      depth={5}
      segments={20}
      color={color}
    />
  )
}

// Particle trail that follows mouse
const ParticleTrail = () => {
  const count = 50
  const mesh = useRef()
  const { mouse, viewport } = useThree()
  
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [0, 0, 0],
        scale: 1 - (i / count) * 0.8,
        speed: 0.05 + Math.random() * 0.02
      })
    }
    return temp
  }, [])

  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  useFrame(() => {
    const targetX = (mouse.x * viewport.width) / 2
    const targetY = (mouse.y * viewport.height) / 2
    
    particles.forEach((particle, i) => {
      if (i === 0) {
        particle.position[0] = THREE.MathUtils.lerp(particle.position[0], targetX, 0.2)
        particle.position[1] = THREE.MathUtils.lerp(particle.position[1], targetY, 0.2)
      } else {
        particle.position[0] = THREE.MathUtils.lerp(
          particle.position[0], 
          particles[i - 1].position[0], 
          particle.speed
        )
        particle.position[1] = THREE.MathUtils.lerp(
          particle.position[1], 
          particles[i - 1].position[1], 
          particle.speed
        )
      }
      
      dummy.position.set(particle.position[0], particle.position[1], 5)
      dummy.scale.setScalar(particle.scale * 0.05)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#7c3aed" transparent opacity={0.6} />
    </instancedMesh>
  )
}

const Scene = ({ sections, activeSection, setActiveSection, isLoading }) => {
  const groupRef = useRef()
  const { mouse, viewport } = useThree()

  // Rotate scene slightly based on mouse
  useFrame((state) => {
    if (groupRef.current && !activeSection) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.2,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.y * 0.1,
        0.05
      )
    }
  })

  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#7c3aed" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
      <pointLight position={[0, 10, -10]} intensity={0.5} color="#06b6d4" />

      {/* Stars background */}
      <Stars 
        radius={sceneConfig.stars.radius} 
        depth={sceneConfig.stars.depth} 
        count={sceneConfig.stars.count} 
        factor={4} 
        saturation={0} 
        fade 
        speed={1}
      />

      {/* Sparkles */}
      <Sparkles 
        count={sceneConfig.sparkles.count}
        scale={20}
        size={sceneConfig.sparkles.size}
        speed={sceneConfig.sparkles.speed}
        color="#7c3aed"
      />

      {/* Nebula clouds for atmosphere */}
      <NebulaCloud position={[-15, 8, -30]} color="#7c3aed" opacity={0.12} />
      <NebulaCloud position={[18, -5, -25]} color="#ec4899" opacity={0.1} />
      <NebulaCloud position={[0, 15, -35]} color="#06b6d4" opacity={0.08} />

      {/* Particle trail following mouse */}
      <ParticleTrail />

      {/* Main group that rotates */}
      <group ref={groupRef}>
        {/* Central orb */}
        <Float
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={1}
        >
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[1.5, 64, 64]} />
            <MeshDistortMaterial
              color="#1a1a2e"
              envMapIntensity={0.5}
              clearcoat={1}
              clearcoatRoughness={0}
              metalness={0.9}
              roughness={0.1}
              distort={0.4}
              speed={2}
            />
          </mesh>
          
          {/* Inner glow */}
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[1.2, 32, 32]} />
            <meshBasicMaterial color="#7c3aed" transparent opacity={0.3} />
          </mesh>
        </Float>

        {/* Floating section objects */}
        {sections.map((section, index) => (
          <FloatingObject
            key={section.id}
            section={section}
            index={index}
            isActive={activeSection === section.id}
            onClick={() => setActiveSection(section.id)}
            isLoading={isLoading}
          />
        ))}

        {/* Orbital rings */}
        {sceneConfig.orbitalRings.map((ring, index) => (
          <OrbitalRing 
            key={index}
            radius={ring.radius} 
            color={ring.color} 
            speed={ring.speed} 
            tilt={ring.tilt} 
          />
        ))}
      </group>

      {/* Post-processing effects */}
      <EffectComposer>
        <DepthOfField
          focusDistance={0}
          focalLength={0.02}
          bokehScale={2}
          height={480}
        />
        <Bloom 
          luminanceThreshold={sceneConfig.postProcessing.bloom.luminanceThreshold}
          luminanceSmoothing={sceneConfig.postProcessing.bloom.luminanceSmoothing}
          intensity={sceneConfig.postProcessing.bloom.intensity}
        />
        <ChromaticAberration offset={sceneConfig.postProcessing.chromaticAberration.offset} />
        <Vignette eskil={false} offset={0.1} darkness={0.8} />
      </EffectComposer>
    </>
  )
}

// Orbital ring component
const OrbitalRing = ({ radius, color, speed, tilt = 0 }) => {
  const ringRef = useRef()

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += speed * 0.01
    }
  })

  return (
    <group rotation={[tilt, 0, 0]} ref={ringRef}>
      <mesh>
        <torusGeometry args={[radius, 0.02, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

export default Scene
