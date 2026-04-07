import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function Galaxy({ params, paused }) {
  const pointsRef = useRef()
  const particlesRef = useRef([])

  const { positions, colors, particles } = useMemo(() => {
    const {
      numParticles,
      numArms,
      galaxySize,
      spiralTightness,
      gravity,
      centerMass,
    } = params

    const positions = new Float32Array(numParticles * 3)
    const colors = new Float32Array(numParticles * 3)
    const particles = []

    for (let i = 0; i < numParticles; i++) {
      const angle = Math.random() * Math.PI * 2
      const armOffset = Math.floor(Math.random() * numArms) * ((Math.PI * 2) / numArms)
      const spiralAngle = angle + armOffset

      const distance = Math.pow(Math.random(), 0.7) * galaxySize
      const totalAngle = spiralAngle + (distance / galaxySize) * spiralTightness

      const x = Math.cos(totalAngle) * distance
      const z = Math.sin(totalAngle) * distance
      const y = (Math.random() - 0.5) * distance * 0.1

      const distFromCenter = Math.sqrt(x * x + z * z) + 1
      const orbitalSpeed = Math.sqrt((gravity * centerMass) / distFromCenter) * 0.8

      const vx = (-z / distFromCenter) * orbitalSpeed
      const vz = (x / distFromCenter) * orbitalSpeed
      const vy = (Math.random() - 0.5) * orbitalSpeed * 0.05

      particles.push({
        position: new THREE.Vector3(x, y, z),
        velocity: new THREE.Vector3(vx, vy, vz),
      })

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      const distRatio = distance / galaxySize
      let r, g, b
      if (distRatio < 0.3) {
        r = 0.7 + Math.random() * 0.3
        g = 0.8 + Math.random() * 0.2
        b = 1.0
      } else if (distRatio < 0.7) {
        r = 1.0
        g = 0.9 + Math.random() * 0.1
        b = 0.7 + Math.random() * 0.3
      } else {
        r = 1.0
        g = 0.5 + Math.random() * 0.3
        b = 0.3 + Math.random() * 0.2
      }

      colors[i * 3] = r
      colors[i * 3 + 1] = g
      colors[i * 3 + 2] = b
    }

    return { positions, colors, particles }
  }, [params])

  // Keep particles ref in sync
  useEffect(() => {
    particlesRef.current = particles
  }, [particles])

  useFrame(() => {
    if (paused || !pointsRef.current) return

    const { gravity, centerMass, dampening, numParticles } = params
    const posArray = pointsRef.current.geometry.attributes.position.array
    const pts = particlesRef.current

    for (let i = 0; i < numParticles; i++) {
      const p = pts[i]
      const dist = p.position.length()

      if (dist > 0.1) {
        const gravForce = (gravity * centerMass) / (dist * dist)
        const dir = p.position.clone().normalize().multiplyScalar(-gravForce)
        p.velocity.add(dir)
      }

      p.velocity.multiplyScalar(dampening)
      p.position.add(p.velocity)

      posArray[i * 3] = p.position.x
      posArray[i * 3 + 1] = p.position.y
      posArray[i * 3 + 2] = p.position.z
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={colors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={2}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation={false}
      />
    </points>
  )
}

function GalaxyCenter() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[5, 32, 32]} />
        <meshBasicMaterial color={0xffffaa} transparent opacity={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[20, 32, 32]} />
        <meshBasicMaterial color={0xffdd88} transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

export default function GalaxyScene({ params, paused }) {
  return (
    <Canvas
      camera={{ position: [0, 400, 700], fov: 75, near: 0.1, far: 10000 }}
      style={{ width: '100vw', height: '100vh', background: '#000' }}
      gl={{ antialias: true }}
    >
      <Galaxy params={params} paused={paused} />
      <GalaxyCenter />
      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={100}
        maxDistance={2500}
        mouseButtons={{
          LEFT: 0,   // ROTATE
          MIDDLE: 1, // DOLLY
          RIGHT: 2,  // PAN
        }}
      />
    </Canvas>
  )
}
