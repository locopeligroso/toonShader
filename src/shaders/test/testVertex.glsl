// testVertex.glsl
precision mediump float;

varying vec3 vNormal;
varying vec3 vPosition;

void main() {
    // world space
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    // normal corretta
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

