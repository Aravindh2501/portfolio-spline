import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Particles from '../Particles'

export default function BackgroundScene() {
  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
      >
        <Suspense fallback={null}>
          <Particles count={1800} />
        </Suspense>
      </Canvas>
    </div>
  )
}
