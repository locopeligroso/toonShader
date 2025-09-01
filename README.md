# r3f-assets (R3F + drei)

Gestione semplice e centralizzata di **texture**, **modelli GLTF** e **materiali PBR** per React Three Fiber.

## Cosa fa

- Carica texture per materiale (albedo/diffuse, normal, roughness, ao, displacement, …)
- Carica modelli GLTF definiti “flat”
- Genera automaticamente **MeshStandardMaterial** o **MeshPhysicalMaterial** a seconda delle proprietà presenti
- Espone lo stato di caricamento tramite `useProgress`

---

## Installazione

```bash
npm i three @react-three/fiber @react-three/drei
```

## Struttura consigliata

```
src/
  hooks/
    useAssets.js
    useAutoMaterials.js
    materialMaps.js
  sources.js
  Experience.jsx
```

---

## Configurazione: `sources.js`

Definisci **materiali** (texture annidate) e **modelli** (flat).

```js
export const sourceList = {
  // Materiale standard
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

  // Materiale fisico (vetro)
  frostedGlass: {
    roughness: 0.2,
    transmission: 0.9,
    ior: 1.33,
    thickness: 0.1,
    color: '#ff0000',
    attenuationColor: '#ff0000',
    attenuationDistance: 0.4,
  },

  // Modello flat
  car: { path: './models/car.glb', type: 'gltf' },
}
```

> Suggerimento: usa sempre normal **OpenGL** (`*_nor_gl_*`).

---

## Hook disponibili

### `useAssets()`

Restituisce:

```js
const { textures, models, progress } = useAssets()
```

- `textures`: oggetto annidato per materiale (es. `textures.paintedConcrete.normalMap`)
- `models`: oggetto flat (es. `models.car`)
- `progress`: stato di caricamento di drei

### `useAutoMaterials()`

Crea materiali per ogni materiale definito in `sourceList`:

```js
const { paintedConcreteMaterial, frostedGlassMaterial } = useAutoMaterials()
```

---

## Esempi

### Scena base

```jsx
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import useAutoMaterials from './hooks/useAutoMaterials'

function Scene() {
  const { paintedConcreteMaterial, frostedGlassMaterial } = useAutoMaterials()

  return (
    <>
      <OrbitControls />
      <Environment preset="city" />
      <mesh material={paintedConcreteMaterial} position={[-2,0,0]}>
        <boxGeometry args={[1,1,1]} />
      </mesh>
      <mesh material={frostedGlassMaterial} position={[2,0,0]}>
        <sphereGeometry args={[1,48,48]} />
      </mesh>
    </>
  )
}

---

## Note utili
- **Vetro**: richiede ambiente (`<Environment />`) o oggetti da rifrangere. Regola `roughness`, `thickness`, `attenuationDistance`.
- **Normal map**: preferisci file `_nor_gl_` (OpenGL).
- **AO**: serve `uv2` sulla geometria (vedi esempio).
- **Displacement**: aumenta i segmenti della geometria e regola `displacementScale` nel `sourceList`.

## Licenza
MIT

```
# toonShader
