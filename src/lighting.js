// Raumbeleuchtung: jeder Raum hat eigene Lampen, dadurch scheint kein Licht durch Wände
import * as THREE from "three";

const MAX = 10;
const srgb = ([r, g, b]) => new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);

const VERT = `
varying vec3 vPos; varying vec3 vNormal;
void main() {
  vec4 p = modelMatrix * vec4(position, 1.0);
  vPos = p.xyz; vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * p;
}`;
const FRAG = `
uniform vec3 base; uniform vec3 ambient;
uniform sampler2D tex; uniform float texScale;
uniform vec3 lampPos[${MAX}]; uniform vec3 lampColor[${MAX}];
varying vec3 vPos; varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 light = ambient * (0.78 + 0.22 * n.y + 0.08 * n.x);
  vec3 tint = vec3(0.0);
  for (int i = 0; i < ${MAX}; i++) {
    vec3 v = lampPos[i] - vPos;
    float d = length(v);
    float facing = 0.55 + 0.45 * max(dot(n, v / max(d, 0.001)), 0.0);
    vec3 l = lampColor[i] * facing / (1.0 + 0.3 * d * d);
    light += l; tint += l;
  }
  vec3 albedo = base;
  if (texScale > 0.0) albedo *= texture2D(tex, vPos.xz * texScale).rgb;
  gl_FragColor = vec4(min(albedo * light + tint * 0.05 * (0.4 + albedo), vec3(1.0)), 1.0);
  #include <colorspace_fragment>
}`;

// Liefert eine Materialfabrik für einen Bereich
export function roomLight(ambient, lamps, baseY, offX = 0) {
  const pos = [], col = [];
  for (let i = 0; i < MAX; i++) {
    const l = lamps[i];
    pos.push(l ? new THREE.Vector3(l.x + offX, baseY + l.h, l.y) : new THREE.Vector3());
    col.push(l ? srgb(l.color).multiplyScalar((0.08 + 0.6 * l.level) * l.strength) : new THREE.Color(0, 0, 0));
  }
  const shared = { ambient: { value: ambient }, lampPos: { value: pos }, lampColor: { value: col } };
  return (color, tex = null, metres = 0) => new THREE.ShaderMaterial({ uniforms: { ...shared, base: { value: new THREE.Color(color) }, tex: { value: tex }, texScale: { value: tex ? 1 / metres : 0 } }, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide });
}

// Sichtbare Strahlen: Anzahl, Länge und Deckkraft zeigen die Helligkeit; sie enden an der Wand
export function lightRays(lamp, baseY, inside, lines = false) {
  const group = new THREE.Group();
  const color = srgb(lamp.color), level = lamp.level;
  const from = new THREE.Vector3(lamp.x, baseY + lamp.h, lamp.y);
  const count = 8 + Math.round(level * 28), length = (0.3 + 1.5 * level) * lamp.strength;
  const points = [], colors = [];
  let reach = length;
  for (let i = 0; i < count; i++) {
    const a = i * 2.399963, down = 0.15 + 0.75 * ((i * 0.618034) % 1);
    const flat = Math.sqrt(1 - down * down);
    const dir = new THREE.Vector3(Math.cos(a) * flat, -down, Math.sin(a) * flat);
    let len = 0.16;
    while (len < length) {
      const next = len + 0.08;
      if (lamp.h - down * next < 0.03 || !inside(lamp.x + dir.x * next, lamp.y + dir.z * next)) break;
      len = next;
    }
    const a0 = from.clone().addScaledVector(dir, 0.16), a1 = from.clone().addScaledVector(dir, len);
    points.push(a0, a1);
    colors.push(color.r, color.g, color.b, 0.35 + 0.65 * level, color.r, color.g, color.b, 0);
  }
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 4));
  if (lines) group.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false })));
  // Lichtkegel nach unten, so breit wie der Platz bis zur nächsten Wand
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    let r = 0.1;
    while (r < reach && inside(lamp.x + Math.cos(a) * (r + 0.08), lamp.y + Math.sin(a) * (r + 0.08))) r += 0.08;
    reach = r;
  }
  const cone = new THREE.Mesh(new THREE.ConeGeometry(Math.min(reach, 0.25 + level), lamp.h, 32, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.03 + 0.11 * level, depthWrite: false, side: THREE.DoubleSide }));
  cone.position.set(lamp.x, baseY + lamp.h / 2, lamp.y);
  group.add(cone);
  return group;
}
