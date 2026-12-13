'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

export interface GalaxyNode {
  id: string
  name: string
  category: string
  count: number
  position: [number, number, number]
  color: string
}

const GALAXY_NODES: GalaxyNode[] = [
  { id: 'liquid', name: 'Liquid Glass UI', category: 'Optics & Lenses', count: 14, position: [2.1, 0.85, 0.4], color: '#38bdf8' },
  { id: 'aceternity', name: 'Aceternity UI', category: '3D & Aurora', count: 12, position: [-2.0, 1.05, -0.35], color: '#818cf8' },
  { id: 'kokonut', name: 'Kokonut UI', category: 'Motion & AI', count: 18, position: [1.5, -1.05, -0.9], color: '#34d399' },
  { id: 'cult', name: 'Cult UI', category: 'Dynamic Islands', count: 8, position: [-1.55, -0.9, 1.0], color: '#f472b6' },
  { id: 'eldora', name: 'Eldora UI', category: 'Text & Canvas', count: 9, position: [0.25, 1.55, -1.2], color: '#fbbf24' },
  { id: 'originkit', name: 'OriginKit', category: 'WebGL2 Shaders', count: 7, position: [-0.2, -1.45, -1.1], color: '#a78bfa' },
]

const CORE_VERTEX_SHADER = `
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);

  vec3 displaced = position;
  float wave = sin(position.x * 4.0 + uTime * 1.4) * cos(position.y * 4.0 + uTime * 1.1);
  displaced += normal * (wave * 0.065);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`

const CORE_FRAGMENT_SHADER = `
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
varying vec3 vNormal;

void main() {
  float scanline = sin(vUv.y * 80.0 + uTime * 3.5) * 0.5 + 0.5;
  float fresnel = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), 2.4);
  vec3 coreGlow = mix(uColor * 0.45, vec3(0.75, 0.92, 1.0), fresnel);
  vec3 finalColor = coreGlow + uColor * (scanline * 0.22 + fresnel * 0.85);
  gl_FragColor = vec4(finalColor, 0.95);
}
`

function HolographicCore() {
  const meshRef = useRef<THREE.Mesh>(null)

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#0055FF') },
        },
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        transparent: true,
      }),
    []
  )

  useEffect(() => {
    return () => {
      shaderMaterial.dispose()
    }
  }, [shaderMaterial])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.32
      meshRef.current.rotation.x += dt * 0.14
    }
  })

  return (
    <mesh ref={meshRef} material={shaderMaterial}>
      <icosahedronGeometry args={[0.72, 4]} />
    </mesh>
  )
}

function InstancedStarfield({ count = 900 }: { count?: number }) {
  const instRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const seeds = useMemo(() => {
    const out = []
    for (let i = 0; i < count; i++) {
      out.push({
        angle: (i / count) * Math.PI * 2 + (i % 7) * 0.35,
        radius: 1.6 + ((i * 37) % 100) / 36,
        y: ((((i * 53) % 100) / 100) - 0.5) * 2.6,
        speed: 0.0018 + (i % 5) * 0.0005,
        scale: 0.55 + (i % 4) * 0.22,
      })
    }
    return out
  }, [count])

  useFrame((_, delta) => {
    const mesh = instRef.current
    if (!mesh) return
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const dt = reducedMotion ? 0 : Math.min(delta, 0.05) * 60

    for (let i = 0; i < seeds.length; i++) {
      const p = seeds[i]
      p.angle += p.speed * dt
      dummy.position.set(
        Math.cos(p.angle) * p.radius,
        p.y + Math.sin(p.angle * 2) * 0.12,
        Math.sin(p.angle) * p.radius
      )
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={instRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.022, 8, 8]} />
      <meshBasicMaterial color="#60a5fa" transparent opacity={0.55} />
    </instancedMesh>
  )
}

function OrbitNetwork({
  selectedId,
  onSelect,
}: {
  selectedId: string
  onSelect: (node: GalaxyNode) => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRefs = useRef<Record<string, THREE.Mesh | null>>({})

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.12
    }

    for (const node of GALAXY_NODES) {
      const mesh = sphereRefs.current[node.id]
      if (!mesh) continue
      const targetScale = node.id === selectedId ? 1.38 : 1
      const nextScale = reducedMotion
        ? targetScale
        : THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, dt)
      mesh.scale.setScalar(nextScale)
    }
  })

  return (
    <group ref={groupRef}>
      {GALAXY_NODES.map((node, idx) => {
        const isSelected = node.id === selectedId
        const next = GALAXY_NODES[(idx + 1) % GALAXY_NODES.length]
        return (
          <group key={node.id}>
            <Line
              points={[[0, 0, 0], node.position]}
              color={isSelected ? node.color : '#475569'}
              lineWidth={isSelected ? 2 : 1}
              transparent
              opacity={isSelected ? 0.9 : 0.45}
            />
            <Line
              points={[node.position, next.position]}
              color="#334155"
              lineWidth={1}
              transparent
              opacity={0.35}
            />
            <mesh
              ref={(el) => {
                sphereRefs.current[node.id] = el
              }}
              position={node.position}
              onClick={(e) => {
                e.stopPropagation()
                onSelect(node)
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto'
              }}
            >
              <sphereGeometry args={[0.18, 20, 20]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isSelected ? 0.85 : 0.25}
                roughness={0.2}
                metalness={0.6}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export function ComponentGalaxy3D({
  onExploreRegistry,
  className = 'h-[320px]',
}: {
  onExploreRegistry?: (node: GalaxyNode) => void
  className?: string
}) {
  const [selected, setSelected] = useState<GalaxyNode>(GALAXY_NODES[0])

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-hairline bg-[#06080f] ${className}`}>
      <Canvas
        role="img"
        aria-label="Interactive 3D UI registry galaxy. Drag to orbit, scroll to zoom, or pick a registry below."
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.2, 5.1], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[6, 6, 6]} intensity={1.4} color="#93c5fd" />
        <pointLight position={[-5, -4, -4]} intensity={0.8} color="#818cf8" />

        <HolographicCore />
        <OrbitNetwork selectedId={selected.id} onSelect={setSelected} />
        <InstancedStarfield count={900} />

        <OrbitControls
          enableDamping
          dampingFactor={0.06}
          enablePan={false}
          minDistance={3.2}
          maxDistance={7.5}
        />
      </Canvas>

      {/* Interactive Node Selector & Status Overlay */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-white/10 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-sky-300 backdrop-blur-md">
          R3F + InstancedMesh (900) + GLSL Core
        </span>
        <span className="rounded-full border border-white/10 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
          Drag to orbit · Scroll to zoom
        </span>
      </div>

      <div className="pointer-events-auto absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/65 px-3.5 py-2.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: selected.color }}
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {selected.name} ·{' '}
              <span className="font-mono text-[11px] text-sky-300">{selected.category}</span>
            </p>
            <p className="font-mono text-[10px] text-zinc-400">
              {selected.count} curated components
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {GALAXY_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => {
                setSelected(node)
                onExploreRegistry?.(node)
              }}
              aria-label={`Select ${node.name}`}
              className={`rounded-md px-2 py-1 font-mono text-[10px] transition cursor-pointer ${
                node.id === selected.id
                  ? 'bg-white/20 text-white font-semibold'
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {node.id}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ComponentGalaxy3D
