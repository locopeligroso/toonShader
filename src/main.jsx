import { Canvas } from '@react-three/fiber'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { Color, PCFSoftShadowMap, SRGBColorSpace } from 'three'

import './styles.css'
import Experience from './Experience'

function created({ gl }) {
  gl.shadowMap.enabled = true
  gl.shadowMap.type = PCFSoftShadowMap
  gl.colorSpace = SRGBColorSpace
  gl.setClearColor(new Color('#1d1d1d'))
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Canvas
      camera={{
        fov: 25,
        near: 0.1,
        far: 300,
        position: [-15, 20, 15],
      }}
      shadows
      onCreated={created}
    >
      <Experience />
    </Canvas>
  </StrictMode>,
)
