export const sourceList = {
  paintedConcrete: {
    diffuseMap: {
      path: './textures/painted_concrete_diff_1k.jpg',
      type: 'jpg',
    },
    roughnessMap: {
      path: './textures/painted_concrete_rough_1k.jpg',
      type: 'jpg',
    },
    normalMap: {
      path: './textures/painted_concrete_nor_gl_1k.jpg',
      type: 'jpg',
    },
    roughness: 1,
    metalness: 0,
  },

  frostedGlass: {
    roughness: 0.2,
    transmission: 0.9,
    ior: 1.33,
    thickness: 0.01,
    attenuationColor: '#ff0000',
    attenuationDistance: 0.4,
    envMapIntensity: 1.0,
  },

  Suzanne: {
    path: './models/suzanne.gltf',
    type: 'gltf',
  },
}
