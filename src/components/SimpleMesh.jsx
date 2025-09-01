export default function SimpleMesh({
  geometry,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  material,
  children,
}) {
  return (
    <mesh
      rotation={rotation}
      geometry={geometry}
      material={material}
      position={position}
    >
      {children}
    </mesh>
  )
}
