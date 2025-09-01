precision mediump float;

uniform vec3 uColor;
uniform vec2 uResolution;
uniform float uShadowRepetitions;
uniform vec3 uShadowColor;
uniform float uLightRepetitions;
uniform vec3 uLightColor; // usata anche come colore luce direzionale
uniform float uEdgeThreshold;

uniform float uDark100Value;
uniform float uDark50Value;
uniform float uColorValue;
uniform float uLight50Value;
uniform float uLight100Value;

uniform vec3 uLightDir; // direzione luce per toon + directional

varying vec3 vNormal;
varying vec3 vPosition;

// Include modulari
#include ../includes/directionalLight.glsl
#include ../test/toon5.glsl        // deve esportare: vec3 toonStep5(vec3 base, float shade, float t0, float t1, float t2, float t3, float t4)
#include ../test/halftone.glsl     // deve esportare: vec3 halftone(...)

void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vPosition);
    vec3 Ldir = normalize(uLightDir);

    // 1) Toon metric: solo N·Ldir
    float shade = max(dot(N, Ldir), 0.0);

    // 2) Soglie normalizzate (0..5 -> 0..1)
    float t0 = clamp(uDark100Value / 5.0, 0.0, 1.0);
    float t1 = clamp(uDark50Value / 5.0, 0.0, 1.0);
    float t2 = clamp(uColorValue / 5.0, 0.0, 1.0);
    float t3 = clamp(uLight50Value / 5.0, 0.0, 1.0);
    float t4 = clamp(uLight100Value / 5.0, 0.0, 1.0);

    // 3) Colore toon (centrale = uColor)
    vec3 color = toonStep5(uColor, shade, t0, t1, t2, t3, t4);

    // 4) Aggiungi la tua directional (diffuse+spec) in modo soft
    //    Usiamo uLightColor come colore luce, intensità 1, spec power 16
    vec3 lightRGB = directionalLight(uLightColor, 1.0, N, Ldir, V, 16.0);
    float lit = clamp(dot(lightRGB, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.5);
    // blending morbido per non distruggere le bande toon
    color *= (0.5 + 0.5 * lit);

    // 5) Outline opzionale
    if (uEdgeThreshold > 0.0) {
        float ndotv = dot(N, V);
        float edge = smoothstep(0.0, uEdgeThreshold, 1.0 - ndotv);
        color = mix(vec3(0.0), color, 1.0 - edge);
    }

    // 6) Halftone (ombre + luci) come nel tuo schema
    color = halftone(color, uShadowRepetitions, vec3(0.0, -1.0, 0.0), -0.8, 1.5, uShadowColor, N);
    color = halftone(color, uLightRepetitions, vec3(1.0, 1.0, 0.0), 0.5, 1.5, uLightColor, N);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}

