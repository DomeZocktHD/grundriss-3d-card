// 3D-Vorschaubilder einzelner Möbel und Geräte (ein gemeinsamer Renderer)
import * as THREE from "three";
import { FURNITURE, buildFurniture } from "./furniture.js";
import { STYLES, buildOpening } from "./doors.js";
import { screenTexture } from "./textures.js";

const ANGLES = { iso: [0.65, 0.5], front: [0, 0.06], side: [Math.PI / 2, 0.06], top: [0, 1.5] };
const thumbs = new Map();
let gl, scene, camera;

function setup() {
  if (gl) return;
  gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(22, 1, 0.01, 200);
  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(3, 6, 5);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f99, 1.9), sun);
}

// Zeichnet ein Möbel in ein 2D-Canvas; view: iso/front/side/top oder [Drehung, Neigung]
export function drawItem(canvas, item, view = "iso", on = false) {
  const anim = [], noop = () => {};
  const node = buildFurniture({ ...item, entity: item.entity || "" }, {
    on, preview: true, anim, level: 1, color: new THREE.Color(0xffd27a), heating: true,
    mat: (color) => new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }),
    glow: () => new THREE.Object3D(), glowAt: noop, puff: noop, rain: noop, spray: noop, jet: noop, screen: screenTexture,
  });
  anim.forEach((fn) => fn(0.6));
  drawNode(canvas, node, view);
}

// Tür oder Fenster mit einem Stück Wand
export function drawOpening(canvas, o, key, view = "iso", open = true) {
  const mat = (color) => new THREE.MeshLambertMaterial({ color });
  const node = new THREE.Group(), y0 = o.type === "window" ? 0.5 : 0, h = o.type === "window" ? 1.2 : 2.1, w = o.width, wall = (bw, bh, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.14), mat(0xe9e3d8)); m.position.set(x, y, 0); node.add(m); };
  const top = y0 + h;
  wall(0.22, top + 0.14, -0.11, (top + 0.14) / 2); wall(0.22, top + 0.14, w + 0.11, (top + 0.14) / 2); wall(w, 0.14, w / 2, top + 0.07);
  if (y0) wall(w, y0, w / 2, y0 / 2);
  const built = buildOpening(o, key, { w, h, wall: 0.14, mat, open, swing: 0.9 });
  built.group.position.y = y0;
  node.add(built.group);
  drawNode(canvas, node, view);
}

function drawNode(canvas, node, view) {
  setup();
  const [yaw, pitch] = Array.isArray(view) ? view : ANGLES[view];
  scene.add(node);
  const box = new THREE.Box3().setFromObject(node), c = box.getCenter(new THREE.Vector3()), r = Math.max(0.05, box.getSize(new THREE.Vector3()).length() / 2);
  const W = canvas.width, H = canvas.height;
  gl.setSize(W, H, false);
  camera.aspect = W / H;
  camera.near = r * 0.1;
  camera.far = r * 30;
  // Genau auf die aus dieser Richtung sichtbare Größe einpassen
  const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), up = new THREE.Vector3().crossVectors(dir, right);
  const tv = Math.tan((camera.fov * Math.PI) / 360), th = tv * camera.aspect;
  let dist = 0.05;
  for (let n = 0; n < 8; n++) {
    const q = new THREE.Vector3(n & 1 ? box.max.x : box.min.x, n & 2 ? box.max.y : box.min.y, n & 4 ? box.max.z : box.min.z).sub(c);
    dist = Math.max(dist, q.dot(dir) + Math.max(Math.abs(q.dot(right)) / th, Math.abs(q.dot(up)) / tv) * 1.1);
  }
  camera.position.set(c.x + Math.sin(yaw) * Math.cos(pitch) * dist, c.y + Math.sin(pitch) * dist, c.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  camera.lookAt(c);
  camera.updateProjectionMatrix();
  gl.render(scene, camera);
  const g = canvas.getContext("2d");
  g.clearRect(0, 0, W, H);
  g.drawImage(gl.domElement, 0, 0, W, H);
  scene.remove(node);
  node.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat().filter(Boolean)) m.dispose(); });
}

export function thumb(type) {
  if (!thumbs.has(type)) {
    const canvas = Object.assign(document.createElement("canvas"), { width: 176, height: 128 });
    const [kind, style] = type.split("/");
    try { if (style) drawOpening(canvas, { type: kind, width: STYLES[kind][style].width }, style, [0.45, 0.25]); else drawItem(canvas, { type, w: FURNITURE[type][1], d: FURNITURE[type][2] }); thumbs.set(type, canvas.toDataURL()); } catch { thumbs.set(type, ""); }
  }
  return thumbs.get(type);
}

export function releasePreview() {
  gl?.dispose();
  gl?.forceContextLoss();
  gl = null;
}
