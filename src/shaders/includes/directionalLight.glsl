vec3 directionalLight(
    vec3 lightColor,
    float lightIntensity,
    vec3 normal,
    vec3 lightDirection,
    vec3 viewDirection,
    float specularPower
) {
    vec3 L = normalize(lightDirection);
    vec3 R = reflect(-L, normal);

    float shading = max(dot(normal, L), 0.0);

    float specular = max(-dot(R, viewDirection), 0.0);
    specular = pow(specular, specularPower);

    return lightColor * lightIntensity * (shading + specular);
}

