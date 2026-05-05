varying vec2 vUv;
varying vec3 vPosition;
varying float vPhase;

uniform float uTime;
uniform float uOpacity;
uniform vec3 uColorA;   // violet
uniform vec3 uColorB;   // magenta
uniform float uGlow;

void main() {
  // Distance from tube center for glow falloff
  float dist = length(vUv - 0.5) * 2.0;

  // Animated color shift along the ring
  float t = sin(vUv.x * 3.14159 * 2.0 + uTime * 0.5 + vPhase) * 0.5 + 0.5;
  vec3 color = mix(uColorA, uColorB, t);

  // Glow — bright core, fade to edge
  float glow = 1.0 - smoothstep(0.0, 1.0, dist);
  glow = pow(glow, 2.0) * uGlow;

  // Rim highlight
  float rim = 1.0 - smoothstep(0.6, 1.0, dist);

  float alpha = (glow + rim * 0.3) * uOpacity;
  alpha = clamp(alpha, 0.0, 1.0);

  gl_FragColor = vec4(color * (1.0 + glow * 2.0), alpha);
}
