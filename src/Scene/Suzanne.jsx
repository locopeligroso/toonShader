import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import useAssets from '../customHooks/useAssets'
import TestMaterial from '../materials/TestMaterial'
import SimpleMesh from '../components/SimpleMesh'

export default function Suzanne() {
  const {
    models: { Suzanne },
  } = useAssets()
  const { nodes } = Suzanne

  return (
    <SimpleMesh geometry={nodes.Suzanne.geometry} material={TestMaterial()} />
  )
}
