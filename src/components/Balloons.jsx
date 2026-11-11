import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

const balloons = [
  [-1.6, 0.6, 0, '#C9A24B', 1], [0, 1.3, -0.5, '#FAF3E8', 1.15], [1.6, 0.4, 0.2, '#B08968', 1],
  [-0.7, -0.5, 0.6, '#EADBC4', 0.9], [0.9, -0.7, 0.5, '#C9A24B', 0.85], [2.4, 1.4, -1, '#4A3426', 0.7],
]

function Balloon({ p: [x, y, z, color, s] }) {
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={1.2}>
      <group position={[x, y, z]} scale={s}>
        <mesh scale={[1, 1.2, 1]}><sphereGeometry args={[0.7, 32, 32]} />
          <meshPhysicalMaterial color={color} roughness={0.15} clearcoat={1} metalness={color === '#C9A24B' ? 0.7 : 0.05} />
        </mesh>
        <mesh position={[0, -1.7, 0]}><cylinderGeometry args={[0.008, 0.008, 1.8]} />
          <meshBasicMaterial color="#B08968" /></mesh>
      </group>
    </Float>
  )
}

function Rig({ children }) {
  const g = useRef()
  useFrame(({ pointer }) => {
    g.current.rotation.y += (pointer.x * 0.4 - g.current.rotation.y) * 0.05
    g.current.rotation.x += (-pointer.y * 0.2 - g.current.rotation.x) * 0.05
  })
  return <group ref={g}>{children}</group>
}

export default function Balloons() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#C9A24B" />
      <Rig>{balloons.map((b, i) => <Balloon key={i} p={b} />)}</Rig>
    </Canvas>
  )
}