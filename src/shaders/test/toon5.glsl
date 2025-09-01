// includes/toon5.glsl
float luma(vec3 c) {
    return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
vec3 clampLumaMax(vec3 c, float maxL) {
    float L = luma(c);
    if (L <= maxL || L <= 0.0) return c;
    return c * (maxL / L);
}
vec3 clampLumaMin(vec3 c, float minL) {
    float L = luma(c);
    if (L >= minL) return c;
    return c * ((minL) / max(L, 1e-6));
}

struct Toon5 {
    vec3 c0;
    vec3 c1;
    vec3 c2;
    vec3 c3;
    vec3 c4;
};

Toon5 buildToon5(vec3 base) {
    Toon5 P;
    vec3 lighter30 = clampLumaMax(mix(base, vec3(1.0), 0.30), 0.90);
    vec3 lighter15 = clampLumaMax(mix(base, vec3(1.0), 0.05), 0.90);
    vec3 darker30 = clampLumaMin(mix(base, vec3(0.0), 0.50), 0.10);
    vec3 darker15 = clampLumaMin(mix(base, vec3(0.0), 0.20), 0.10);
    P.c0 = darker30;
    P.c1 = darker15;
    P.c2 = base;
    P.c3 = lighter15;
    P.c4 = lighter30;
    return P;
}

// ✅ Firma con 7 argomenti (base, shade01, t0..t4)
vec3 toonStep5(vec3 base, float shade01, float t0, float t1, float t2, float t3, float t4) {
    shade01 = clamp(shade01, 0.0, 1.0);
    Toon5 P = buildToon5(base);
    if (shade01 < t0) return P.c0;
    if (shade01 < t1) return P.c1;
    if (shade01 < t2) return P.c2; // base
    if (shade01 < t3) return P.c3;
    return P.c4;
}

