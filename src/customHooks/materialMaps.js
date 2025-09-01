const SYNONYMS = {
  diffuseMap: 'map',
  baseColorMap: 'map',
  albedoMap: 'map',
  colorMap: 'map',
  ambientOcclusionMap: 'aoMap',
  heightMap: 'displacementMap',
}

export function resolveMaterialProp(key) {
  return SYNONYMS[key] ?? key
}
