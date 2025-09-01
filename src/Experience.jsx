import { Environment, Grid, OrbitControls } from '@react-three/drei'
import { useControls } from 'leva'
import { Perf } from 'r3f-perf'

import Example from './Example'
import Scene from './Scene/Scene'

export default function Experience() {
  const { gridSize, ...gridConfig } = useControls(
    'grid',
    {
      gridSize: [10, 10],
      cellSize: { value: 1, min: 0, max: 10, step: 0.1 },
      cellThickness: { value: 1, min: 0, max: 5, step: 0.1 },
      cellColor: '#6f6f6f',
      sectionSize: { value: 10, min: 0, max: 10, step: 0.1 },
      sectionThickness: { value: 1.5, min: 0, max: 5, step: 0.1 },
      sectionColor: '#9d4b4b',
      fadeDistance: { value: 25, min: 0, max: 100, step: 1 },
      fadeStrength: { value: 1, min: 0, max: 1, step: 0.1 },
      followCamera: false,
      infiniteGrid: true,
    },
    { collapsed: true },
  )

  return (
    <>
      <Perf position="top-left" />
      <OrbitControls />
      <Environment preset="sunset" />

      <Grid position={[0, -0.01, 0]} args={gridSize} {...gridConfig} />

      <Scene />
    </>
  )
}
