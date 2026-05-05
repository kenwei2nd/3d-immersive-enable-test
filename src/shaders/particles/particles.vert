attribute float aPhase;
attribute float aRadius;

uniform float uTime;
uniform float uScroll;
uniform float uSize;

varying float vAlpha;

void main() {
  vec3 pos = position;

  // Spiral drift
  float angle = aPhase + uTime * 0.15;
  float r = aRadius;
  pos.x += cos(angle) * r * 0.1;
  pos.y += sin(uTime * 0.3 + aPhase) * 0.3;
  pos.z += uTime * 0.05;

  // Disperse on scroll
  pos += normalize(pos) * uScroll * 3.0;

  // Wrap Z
  pos.z = mod(pos.z + 50.0, 100.0) - 50.0;

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float distToCamera = -mvPos.z;
  vAlpha = clamp(1.0 - distToCamera / 60.0, 0.0, 1.0);

  gl_PointSize = uSize * (300.0 / distToCamera);
  gl_Position = projectionMatrix * mvPos;
}
