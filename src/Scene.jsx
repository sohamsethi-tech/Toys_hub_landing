import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

const P = ({ p, s = 1, c, g = 'sphere', args }) => (
  <mesh position={p} scale={s} castShadow={false}>
    {g === 'sphere' ? <sphereGeometry args={args || [1, 24, 24]} /> : <boxGeometry args={args} />}
    <meshStandardMaterial color={c} roughness={0.75} />
  </mesh>
)

function Bear() {
  return (
    <group>
      <P p={[0, -0.5, 0]} s={[0.95, 1.05, 0.85]} c="#b9824b" />
      <P p={[0, -0.4, 0.62]} s={[0.55, 0.65, 0.3]} c="#e6bf8a" />
      <P p={[0, 0.8, 0]} s={0.72} c="#b9824b" />
      <P p={[-0.52, 1.35, 0]} s={0.26} c="#b9824b" /><P p={[0.52, 1.35, 0]} s={0.26} c="#b9824b" />
      <P p={[-0.52, 1.35, 0.12]} s={0.14} c="#f9a8d4" /><P p={[0.52, 1.35, 0.12]} s={0.14} c="#f9a8d4" />
      <P p={[0, 0.62, 0.62]} s={[0.3, 0.24, 0.2]} c="#e6bf8a" />
      <P p={[0, 0.72, 0.8]} s={[0.1, 0.07, 0.07]} c="#2a1a10" />
      <P p={[-0.25, 0.95, 0.62]} s={0.08} c="#2a1a10" /><P p={[0.25, 0.95, 0.62]} s={0.08} c="#2a1a10" />
      <P p={[-1, -0.35, 0.2]} s={[0.3, 0.5, 0.3]} c="#b9824b" /><P p={[1, -0.35, 0.2]} s={[0.3, 0.5, 0.3]} c="#b9824b" />
      <P p={[-0.5, -1.4, 0.35]} s={[0.38, 0.3, 0.45]} c="#b9824b" /><P p={[0.5, -1.4, 0.35]} s={[0.38, 0.3, 0.45]} c="#b9824b" />
      <P p={[-0.22, 0.08, 0.66]} s={[0.2, 0.13, 0.1]} c="#ec4899" /><P p={[0.22, 0.08, 0.66]} s={[0.2, 0.13, 0.1]} c="#ec4899" />
      <P p={[0, 0.08, 0.7]} s={0.08} c="#be185d" />
    </group>
  )
}

const Toy = ({ p, c, g, args, speed = 1 }) => (
  <Float speed={speed} rotationIntensity={1.5} floatIntensity={1.5} position={p}>
    {g === 'torus' ? (
      <mesh><torusGeometry args={args} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>
    ) : g === 'box' ? (
      <mesh><boxGeometry args={args} /><meshStandardMaterial color={c} roughness={0.5} /></mesh>
    ) : (
      <mesh><sphereGeometry args={args} /><meshStandardMaterial color={c} roughness={0.4} /></mesh>
    )}
  </Float>
)

// stops: har section ke liye [bearX, scale]. progress.current = fractional section index
const stops = [[1.9, 1], [-1.9, 1], [0, 0.001], [0, 0.001], [0, 1.25]]
const sm = (t) => t * t * (3 - 2 * t)

export default function Scene({ progress, squash }) {
  const g = useRef(), inner = useRef()
  useFrame((st, dt) => {
    const mobile = st.size.width < 800
    const v = progress.current, i = Math.min(Math.floor(v), stops.length - 2), t = sm(Math.min(v - i, 1))
    const a = stops[i], b = stops[i + 1]
    const tx = mobile ? 0 : a[0] + (b[0] - a[0]) * t
    const ts = (a[1] + (b[1] - a[1]) * t) * (mobile ? 0.7 : 1)
    const k = 1 - Math.pow(0.001, dt)
    g.current.position.x += (tx - g.current.position.x) * k
    g.current.position.y += ((mobile ? 1.1 : 0) - g.current.position.y) * k
    g.current.scale.setScalar(THREE.MathUtils.lerp(g.current.scale.x, ts, k))
    g.current.rotation.y += ((v * Math.PI * 2 + st.pointer.x * 0.5) - g.current.rotation.y) * k
    g.current.rotation.x += ((-st.pointer.y * 0.2) - g.current.rotation.x) * k
    squash.current = Math.max(0, squash.current - dt * 2.2)
    const q = Math.sin(squash.current * Math.PI * 3) * squash.current
    inner.current.scale.set(1 + q * 0.18, 1 - q * 0.28, 1 + q * 0.18)
  })
  return (
    <>
      <hemisphereLight args={['#ffffff', '#9ec5ff', 1.1]} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <group ref={g} onClick={() => (squash.current = 1)} onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')}>
        <Float speed={2} floatIntensity={0.6} rotationIntensity={0.1}><group ref={inner}><Bear /></group></Float>
        <Toy p={[-2, 1.6, -0.5]} c="#ef4444" args={[0.45, 24, 24]} speed={2} />
        <Toy p={[2.1, 0.8, -0.3]} c="#3b82f6" g="box" args={[0.6, 0.6, 0.6]} />
        <Toy p={[-2.1, -1, 0.2]} c="#fcd34d" g="torus" args={[0.45, 0.16, 16, 32]} speed={1.5} />
        <Toy p={[2, -1.4, 0.3]} c="#ec4899" g="torus" args={[0.35, 0.13, 16, 32]} />
        <Toy p={[0.2, 2.3, -0.5]} c="#22c55e" g="box" args={[0.4, 0.4, 0.4]} speed={2} />
      </group>
      <ContactShadows position={[0, -2.1, 0]} opacity={0.35} scale={8} blur={2.5} far={4} resolution={256} frames={1} />
    </>
  )
}
