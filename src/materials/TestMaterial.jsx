// materials/TestMaterial.js
import * as THREE from 'three'
import { useMemo, useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { useControls } from 'leva'

import vertexShader from '../shaders/test/testVertex.glsl'
import fragmentShader from '../shaders/test/testFragment.glsl'

export default function TestMaterial({
  color = '#ff794d',
  shadowColor = '#7d1626',
  lightColor = '#e5ffe0',
  shadowRepetitions = 100,
  lightRepetitions = 100,
  uTime = 0,
  edge = 0.0,
  transparent = false,
} = {}) {
  const { size, gl } = useThree()
  const dpr = Math.min(gl.getPixelRatio(), 2)

  // Leva (tutti i controlli)
  const ctl = useControls('TestMaterial', {
    baseColor: { value: color },
    shadowCol: { value: shadowColor },
    lightCol: { value: lightColor },
    shadowRep: { value: shadowRepetitions, min: 0, max: 300, step: 1 },
    lightRep: { value: lightRepetitions, min: 0, max: 300, step: 1 },
    edgeCtl: { value: edge, min: 0.0, max: 0.5, step: 0.001 },
    // soglie toon (0..5 -> normalizzate nello shader)
    dark100Value: { value: 0.1, min: 0.0, max: 0.1, step: 0.00001 },
    dark50Value: { value: 1.0, min: 0.0, max: 5.0, step: 0.01 },
    colorValue: { value: 2.5, min: 0.0, max: 5.0, step: 0.01 },
    light50Value: { value: 4.0, min: 0.0, max: 5.0, step: 0.01 },
    light100Value: { value: 7.0, min: 0.0, max: 20.0, step: 0.01 },
    // direzione luce
    lightDirX: { value: 1.0, min: -2, max: 2, step: 0.01 },
    lightDirY: { value: 1.0, min: -2, max: 2, step: 0.01 },
    lightDirZ: { value: 0.0, min: -2, max: 2, step: 0.01 },
  })

  // Crea materiale una volta
  const mat = useMemo(() => {
    const m = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent,
      uniforms: {
        uColor: new THREE.Uniform(new THREE.Color(ctl.baseColor)),
        uShadowColor: new THREE.Uniform(new THREE.Color(ctl.shadowCol)),
        uLightColor: new THREE.Uniform(new THREE.Color(ctl.lightCol)),
        uResolution: new THREE.Uniform(new THREE.Vector2(1, 1)),
        uShadowRepetitions: new THREE.Uniform(ctl.shadowRep),
        uLightRepetitions: new THREE.Uniform(ctl.lightRep),
        uEdgeThreshold: new THREE.Uniform(ctl.edgeCtl),
        uTime: new THREE.Uniform(uTime),
        uDark100Value: new THREE.Uniform(ctl.dark100Value),
        uDark50Value: new THREE.Uniform(ctl.dark50Value),
        uColorValue: new THREE.Uniform(ctl.colorValue),
        uLight50Value: new THREE.Uniform(ctl.light50Value),
        uLight100Value: new THREE.Uniform(ctl.light100Value),
        uLightDir: new THREE.Uniform(
          new THREE.Vector3(ctl.lightDirX, ctl.lightDirY, ctl.lightDirZ),
        ),
      },
    })
    m.uniforms.uResolution.value.set(size.width * dpr, size.height * dpr)
    return m
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transparent])

  // Aggiorna tutte le uniform in un colpo
  useEffect(() => {
    const { uniforms: u } = mat

    // numeriche
    const numbers = {
      uTime: uTime,
      uShadowRepetitions: ctl.shadowRep,
      uLightRepetitions: ctl.lightRep,
      uEdgeThreshold: ctl.edgeCtl,
      uDark100Value: ctl.dark100Value,
      uDark50Value: ctl.dark50Value,
      uColorValue: ctl.colorValue,
      uLight50Value: ctl.light50Value,
      uLight100Value: ctl.light100Value,
    }
    for (const k in numbers) u[k].value = numbers[k]

    // colori
    u.uColor.value.set(ctl.baseColor)
    u.uShadowColor.value.set(ctl.shadowCol)
    u.uLightColor.value.set(ctl.lightCol)

    // risoluzione & direzione luce
    u.uResolution.value.set(size.width * dpr, size.height * dpr)
    u.uLightDir.value.set(ctl.lightDirX, ctl.lightDirY, ctl.lightDirZ)
  }, [mat, ctl, size.width, size.height, dpr, uTime])

  return mat
}
