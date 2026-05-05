uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uTime;

varying float vAlpha;

void main() {
  // Soft circle
  float dist = length(gl_PointCoord - vec2(0.5));
  float alpha = 1.0 - smoothstep(0.3, 0.5, dist);

  // Subtle color variation
  float t = sin(uTime * 0.2 + gl_PointCoord.x * 3.14) * 0.5 + 0.5;
  vec3 color = mix(uColorA, uColorB, t);

  gl_FragColor = vec4(color, alpha * vAlpha * 0.6);
}
