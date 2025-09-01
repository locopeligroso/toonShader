// /hooks/useAutoMaterials.js
import { useMemo } from 'react'
import {
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  Color,
  Vector2,
} from 'three'
import useAssets from './useAssets'
import { resolveMaterialProp } from './materialMaps'
import { sourceList } from '../sources'

// Proprietà SCALARI che richiedono il MeshPhysicalMaterial
const PHYSICAL_ONLY_SCALARS = new Set([
  'clearcoat',
  'clearcoatRoughness',
  'sheen',
  'sheenRoughness',
  'transmission',
  'thickness',
  'attenuationColor',
  'attenuationDistance',
  'ior',
  'specularIntensity',
  'specularColor',
  'iridescence',
  'iridescenceIOR',
  'iridescenceThicknessRange',
])

// Mappe che richiedono il MeshPhysicalMaterial
const PHYSICAL_ONLY_MAPS = new Set([
  'clearcoatMap',
  'clearcoatRoughnessMap',
  'clearcoatNormalMap',
  'sheenColorMap',
  'sheenRoughnessMap',
  'transmissionMap',
  'thicknessMap',
  'specularIntensityMap',
  'specularColorMap',
  'iridescenceMap',
  'iridescenceThicknessMap',
])

function needsPhysicalFromGroup(group) {
  if (!group || group?.type === 'gltf') return false
  // proprietà scalari fisiche
  for (const key of Object.keys(group)) {
    const val = group[key]
    // salta gli "asset" (oggetti con path/type)
    if (val && typeof val === 'object' && ('path' in val || 'type' in val))
      continue
    if (PHYSICAL_ONLY_SCALARS.has(key)) return true
  }
  // mappe fisiche presenti nel group
  for (const key of Object.keys(group)) {
    const val = group[key]
    if (val && typeof val === 'object' && val.path && val.type) {
      if (PHYSICAL_ONLY_MAPS.has(key)) return true
    }
  }
  return false
}

function needsPhysicalFromMaps(mapsObj) {
  for (const key of Object.keys(mapsObj)) {
    const resolved = resolveMaterialProp(key)
    if (PHYSICAL_ONLY_MAPS.has(resolved)) return true
  }
  return false
}

function applyMaps(mat, mapsObj) {
  Object.entries(mapsObj).forEach(([mapKey, tex]) => {
    const prop = resolveMaterialProp(mapKey)
    if (prop && tex && prop in mat) {
      mat[prop] = tex
    }
  })
}

function applyScalars(mat, group) {
  if (!group) return
  for (const key of Object.keys(group)) {
    const val = group[key]
    // ignora asset (path/type)
    if (val && typeof val === 'object' && ('path' in val || 'type' in val))
      continue
    if (!(key in mat)) continue

    // chiavi che finiscono in Color -> THREE.Color
    if (key.endsWith('Color')) {
      try {
        mat[key] = new Color(val)
      } catch {}
      continue
    }
    // normalScale / clearcoatNormalScale: numero -> (x=y) o array [x,y]
    if (key === 'normalScale' || key === 'clearcoatNormalScale') {
      if (Array.isArray(val) && val.length >= 2)
        mat[key] = new Vector2(val[0], val[1])
      else if (typeof val === 'number') mat[key] = new Vector2(val, val)
      continue
    }
    // intervallo spessore iridescenza
    if (
      key === 'iridescenceThicknessRange' &&
      Array.isArray(val) &&
      val.length >= 2
    ) {
      mat[key] = [val[0], val[1]]
      continue
    }
    // default: assegna numero/boolean/stringa
    mat[key] = val
  }
}

export default function useAutoMaterials() {
  const { textures } = useAssets()

  return useMemo(() => {
    const out = {}

    // 1) prendi TUTTI i "materiali" da sourceList (escludi i modelli flat { type: 'gltf' })
    const materialNames = Object.keys(sourceList).filter((name) => {
      const group = sourceList[name]
      // un modello flat ha group.type (es. 'gltf'); un materiale è un oggetto senza type
      return group && !group.type
    })

    // 2) crea materiale per ognuno (anche se non ha texture)
    materialNames.forEach((materialName) => {
      const group = sourceList[materialName] // proprietà scalari definite in sourceList
      const mapsObj = textures[materialName] ?? {} // texture caricate (se presenti)
      const physicalNeeded =
        needsPhysicalFromGroup(group) || needsPhysicalFromMaps(mapsObj)

      // scegli Standard vs Physical
      const mat = physicalNeeded
        ? new MeshPhysicalMaterial()
        : new MeshStandardMaterial()

      // collega mappe e proprietà
      applyMaps(mat, mapsObj)
      applyScalars(mat, group)

      out[`${materialName}Material`] = mat
    })

    return out
  }, [textures])
}
