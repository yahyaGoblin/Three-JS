import * as THREE from 'three';
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const fov = 75;
const aspect = w / h;
const near = 0.1;
const far = 10;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 3;

const scene = new THREE.Scene();

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

// Torus geometry (radius, tube radius, radial segments, tubular segments)
const geo = new THREE.TorusGeometry(1, 0.4, 16, 100);
const mat = new THREE.MeshStandardMaterial({
  color: 0xaa5500,
  flatShading: true,
});
const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

// Wireframe overlay
const wiremat = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
});
const wiremesh = new THREE.Mesh(geo, wiremat);
wiremesh.scale.set(1.001, 1.001, 1.001);
mesh.add(wiremesh);

const hemiLight = new THREE.HemisphereLight(0x0099ff, 0xaa5500, 1);
scene.add(hemiLight);

function animate() {
  requestAnimationFrame(animate);
  mesh.rotation.x += 0.005;
  mesh.rotation.y += 0.008;
  controls.update();
  renderer.render(scene, camera);
}

animate();