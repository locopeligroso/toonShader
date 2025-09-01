// /hooks/useAssets.js
import { useMemo } from 'react'
import { useTexture, useGLTF, useProgress } from '@react-three/drei'
import { SRGBColorSpace } from 'three'
import { sourceList } from '../sources'
import { resolveMaterialProp } from './materialMaps'

/**
 * Carica tutte le texture dai gruppi materiale
 * - textures[materialName][mapKey] = THREE.Texture
 * - sRGB solo per le color map
 * - flipY = false per compatibilità con GLTF
 */
function useTextures() {
  const textureEntries = useMemo(() => {
    const out = []
    for (const materialName of Object.keys(sourceList)) {
      const group = sourceList[materialName]
      if (group?.type === 'gltf') continue // skip modelli flat

      for (const key of Object.keys(group)) {
        const item = group[key]
        if (!item?.path || !item?.type) continue
        if (['jpg', 'jpeg', 'png', 'webp', 'ktx2'].includes(item.type)) {
          out.push({
            materialName,
            mapKey: key,
            path: item.path,
          })
        }
      }
    }
    return out
  }, [])

  const texturesArray = useTexture(
    textureEntries.length ? textureEntries.map((e) => e.path) : [],
  )

  // Preload
  useMemo(() => {
    textureEntries.forEach((e) => useTexture.preload(e.path))
  }, [textureEntries])

  // Configura ogni texture
  useMemo(() => {
    texturesArray.forEach((tex, i) => {
      if (!tex) return
      tex.flipY = false
      const targetProp = resolveMaterialProp(textureEntries[i].mapKey)
      if (targetProp === 'map') {
        tex.colorSpace = SRGBColorSpace
      }
    })
  }, [texturesArray, textureEntries])

  // Raggruppa per materiale
  return useMemo(() => {
    const grouped = {}
    textureEntries.forEach((entry, i) => {
      const tex = texturesArray[i]
      if (!grouped[entry.materialName]) grouped[entry.materialName] = {}
      grouped[entry.materialName][entry.mapKey] = tex
    })
    return grouped
  }, [texturesArray, textureEntries])
}

/**
 * Carica tutti i modelli flat (type: 'gltf') dal sourceList
 * - models[modelName] = GLTFResult
 */
function useModels() {
  const sources = useMemo(() => {
    return Object.entries(sourceList)
      .filter(([, v]) => v?.type === 'gltf')
      .map(([name, v]) => ({ name, path: v.path }))
  }, [])

  const modelsArray = useGLTF(
    sources.length ? sources.map((s) => s.path) : [],
    true,
  )

  // Preload
  useMemo(() => {
    sources.forEach((s) => useGLTF.preload(s.path))
  }, [sources])

  return useMemo(
    () => Object.fromEntries(sources.map((s, i) => [s.name, modelsArray[i]])),
    [sources, modelsArray],
  )
}

/**
 * Hook principale: raccoglie textures + models + progress
 */
export default function useAssets() {
  const textures = useTextures()
  const models = useModels()
  const progress = useProgress()
  return { textures, models, progress }
}
