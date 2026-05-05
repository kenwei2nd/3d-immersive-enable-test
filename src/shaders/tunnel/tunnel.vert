varying vec2 vUv;
varying vec3 vPosition;
varying float vPhase;

uniform float uTime;
uniform float uPhase;
uniform float uPulseAmp;

void main() {
  vUv = uv;
  vPosition = position;
  vPhase = uPhase;

  // Subtle vertex pulse — makes each ring breathe
  vec3 pos = position;
  float pulse = sin(uTime * 2.0 + uPhase) * uPulseAmp;
  pos += normal * pulse;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
