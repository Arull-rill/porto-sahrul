import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

// Grup yang miring pelan ngikutin posisi mouse
function Rig({ mouse, children }) {
  const g = useRef()
  useFrame((_, dt) => {
    if (!g.current) return
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, mouse.current.x * 0.4, 4, dt)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, mouse.current.y * 0.3, 4, dt)
  })
  return <group ref={g}>{children}</group>
}

function Scene({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 5]} intensity={1.4} color="#ffe2a8" />

      {/* refleksi studio buatan sendiri, tanpa download file HDR */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="rect" intensity={4} position={[0, 5, -9]} scale={[10, 10, 1]} />
          <Lightformer form="rect" intensity={2} position={[-5, 1, -1]} scale={[10, 2, 1]} />
          <Lightformer form="ring" intensity={3} color="#ffd9a0" position={[10, 5, 0]} scale={4} />
        </group>
      </Environment>

      <Rig mouse={mouse}>
        {/* gumpalan emas yang berubah bentuk */}
        <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1.3}>
          <mesh position={[1.35, 1.45, 0.6]}>
            <sphereGeometry args={[0.85, 96, 96]} />
            <MeshDistortMaterial color="#d9b46a" metalness={1} roughness={0.16} distort={0.4} speed={1.8} />
          </mesh>
        </Float>

        {/* cincin chrome */}
        <Float speed={1.2} rotationIntensity={1.2} floatIntensity={1}>
          <mesh position={[-1.55, -1.35, 0.4]} rotation={[1, 0.4, 0]}>
            <torusGeometry args={[0.6, 0.16, 48, 96]} />
            <meshStandardMaterial color="#f2efe9" metalness={1} roughness={0.12} />
          </mesh>
        </Float>

        {/* kristal kecil */}
        <Float speed={2} rotationIntensity={2} floatIntensity={1.6}>
          <mesh position={[1.6, -1.5, 0.2]}>
            <octahedronGeometry args={[0.28]} />
            <meshStandardMaterial color="#d9b46a" metalness={1} roughness={0.2} flatShading />
          </mesh>
        </Float>
      </Rig>
    </>
  )
}

export default function HeroScene() {
  const wrap = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const [run, setRun] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    // berhenti render kalau hero udah keluar layar (hemat baterai)
    const io = new IntersectionObserver(([entry]) => setRun(entry.isIntersecting))
    if (wrap.current) io.observe(wrap.current)

    return () => {
      window.removeEventListener('mousemove', onMove)
      io.disconnect()
    }
  }, [])

  return (
    <div ref={wrap} className={`hero-canvas ${ready ? 'is-ready' : ''}`} aria-hidden="true">
      <Canvas
        frameloop={run ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
        onCreated={() => setReady(true)}
      >
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  )
}
