import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { CanvasTexture, type Group } from 'three'
import type { Language } from '../i18n'
import { keyboardRows, type KeyboardState } from '../lib/keyboard'

function Keycap({ legend, x, z, width, pressed, correct }: {
  legend: string; x: number; z: number; width: number; pressed: boolean; correct?: boolean
}) {
  const key = useRef<Group>(null)
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 64
    const context = canvas.getContext('2d')
    if (context) {
      context.fillStyle = 'white'
      context.font = 'bold 45px system-ui'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(legend, 32, 35)
    }
    return new CanvasTexture(canvas)
  }, [legend])
  useEffect(() => () => texture.dispose(), [texture])
  useFrame((_state, delta) => {
    if (key.current) key.current.position.y += ((pressed ? .015 : .18) - key.current.position.y) * Math.min(delta * 24, 1)
  })
  const color = correct === true ? '#d5f467' : correct === false ? '#ff9b91' : pressed ? '#afb991' : '#575b4a'
  return <group ref={key} position={[x, .18, z]}>
    <mesh>
      <boxGeometry args={[width * .94, .32, .9]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh rotation-x={-Math.PI / 2} position={[0, .164, 0]}>
      <planeGeometry args={[.68, .68]} />
      <meshBasicMaterial map={texture} transparent color={correct !== undefined || pressed ? '#1a1d14' : '#fff'} />
    </mesh>
  </group>
}

function Board({ lang, pressed, flash }: KeyboardState & { lang: Language }) {
  return <group>
    <mesh position={[0, -.18, 0]}>
      <boxGeometry args={[15, .36, 5.5]} />
      <meshStandardMaterial color="#282c23" />
    </mesh>
    {keyboardRows(lang).map((row, y) => {
      const rowWidth = row.reduce((sum, key) => sum + key.width, 0)
      let left = -rowWidth / 2
      return row.map(key => {
        const x = left + key.width / 2
        left += key.width
        return <Keycap key={key.code} legend={key.legend} x={x} z={y - 2} width={key.width}
          pressed={pressed.has(key.code)} correct={flash?.code === key.code ? flash.correct : undefined} />
      })
    })}
  </group>
}

function ContextRecovery({ onFailure }: { onFailure: () => void }) {
  const canvas = useThree(state => state.gl.domElement)
  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onFailure)
    return () => canvas.removeEventListener('webglcontextlost', onFailure)
  }, [canvas, onFailure])
  return null
}

function CameraDrift({ idle }: { idle: boolean }) {
  const previous = useRef(0)
  useFrame(({ camera, clock }, delta) => {
    const offset = idle ? Math.sin(clock.elapsedTime * .7) * .38 : 0
    const next = previous.current + (offset - previous.current) * Math.min(delta * 4, 1)
    camera.position.x += next - previous.current
    previous.current = next
  }, -2)
  return null
}

export default function Keyboard3D({ lang, pressed, flash, active, onFailure }: KeyboardState & {
  lang: Language; active: boolean; onFailure: () => void
}) {
  const [orbiting, setOrbiting] = useState(false)
  return <Canvas dpr={[1, 2]} frameloop={active ? 'always' : 'never'} camera={{ position: [0, 11, 11], fov: 39, zoom: 1.35 }}>
    <CameraDrift idle={!orbiting && pressed.size === 0} />
    <ContextRecovery onFailure={onFailure} />
    <ambientLight intensity={1.6} />
    <directionalLight position={[1, 6, 4]} intensity={1.55} />
    <Board lang={lang} pressed={pressed} flash={flash} />
    <OrbitControls onStart={() => setOrbiting(true)} onEnd={() => setOrbiting(false)} enablePan={false} enableZoom={false} minPolarAngle={.35} maxPolarAngle={1.05}
      minAzimuthAngle={-.35} maxAzimuthAngle={.35} />
  </Canvas>
}
