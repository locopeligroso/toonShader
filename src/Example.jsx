import useAutoMaterials from './customHooks/useAutoMaterials'

export default function Example() {
  const {
    paintedConcreteMaterial,
    frostedGlassMaterial,
    coastSandRocks02Material,
  } = useAutoMaterials()
  return (
    <>
      <mesh position={[2, 0, 0]} material={coastSandRocks02Material}>
        <boxGeometry args={[1, 1, 1, 10, 10, 10]} />
      </mesh>

      <mesh material={paintedConcreteMaterial}>
        <boxGeometry />
      </mesh>

      <mesh position={[-2, 0, 0]} material={frostedGlassMaterial}>
        <sphereGeometry />
      </mesh>
    </>
  )
}
