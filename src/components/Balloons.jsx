import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

// 1. Shifted coordinates to the TOP-LEFT and reduced sizes slightly
const balloons = [
  [-2.0, 1.2, 0, '#C9A24B', 0.85],    // Far left, high up
  [-1.0, 1.8, -0.5, '#FAF3E8', 0.95], // Middle left, highest
  [0.2, 1.0, 0.2, '#B08968', 0.8],    // Right, high
  [-1.6, 0.1, 0.6, '#EADBC4', 0.75],  // Far left, middle
  [-0.4, -0.2, 0.5, '#C9A24B', 0.7],  // Middle, low
  [0.8, 1.9, -1, '#4A3426', 0.55],    // Far right, highest
]

function Balloon({ p: [x, y, z, color, s] }) {
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={1.2}>
      <group position={[x, y, z]} scale={s}>
        <mesh scale={[1, 1.2, 1]}>
          <sphereGeometry args={[0.7, 32, 32]} />
          {/* Softened the material slightly for a more premium look */}
          <meshPhysicalMaterial 
            color={color} 
            roughness={0.25} 
            clearcoat={1} 
            metalness={color === '#C9A24B' ? 0.6 : 0.05} 
          />
        </mesh>
        <mesh position={[0, -1.7, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 1.8]} />
          <meshBasicMaterial color="#B08968" />
        </mesh>
      </group>
    </Float>
  )
}

// NEW: A 3D Decorative Element (Rotating Gold Ring)
function Decoration() {
  const ringRef = useRef()
  
  useFrame((state, delta) => {
    ringRef.current.rotation.x += delta * 0.2
    ringRef.current.rotation.y += delta * 0.5
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      {/* Positioned below the balloons, top left area */}
      <group position={[-1.5, 1.8, 0.5]} scale={0.6}>
        <mesh ref={ringRef}>
          <torusGeometry args={[0.6, 0.15, 16, 100]} />
          <meshPhysicalMaterial 
            color="#C9A24B" 
            metalness={0.9} 
            roughness={0.1} 
            clearcoat={1} 
          />
        </mesh>
      </group>
    </Float>
  )
}

function Rig({ children }) {
  const g = useRef()
  useFrame(({ pointer }) => {
    // Reduced rotation intensity so it doesn't distract from the text
    g.current.rotation.y += (pointer.x * 0.2 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-pointer.y * 0.1 - g.current.rotation.x) * 0.05
  })
  return <group ref={g}>{children}</group>
}

export default function Balloons() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 9], fov: 45 }}>
      {/* Adjusted Lighting for softer, more elegant reflections */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 5, 5]} intensity={1.5} />
      <pointLight position={[-4, -2, 3]} intensity={10} color="#C9A24B" />
      <spotLight position={[0, 5, 0]} intensity={5} angle={0.5} penumbra={1} />
      
      <Rig>
        {balloons.map((b, i) => <Balloon key={i} p={b} />)}
        <Decoration />
      </Rig>
    </Canvas>
  )
}