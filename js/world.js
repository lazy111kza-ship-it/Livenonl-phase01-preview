import * as THREE from "three";
import { CONFIG } from "./config.js";

export function createWorld(container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020508);
  scene.fog = new THREE.FogExp2(0x020508, 0.0025);

  const camera = new THREE.PerspectiveCamera(
    CONFIG.camera.fov,
    window.innerWidth / window.innerHeight,
    CONFIG.camera.near,
    CONFIG.camera.far
  );
  camera.position.set(...CONFIG.camera.position);
  camera.lookAt(...CONFIG.camera.target);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, CONFIG.renderer.maxPixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = false;
  renderer.domElement.setAttribute("aria-label", "Interactive 3D space scene");
  container.appendChild(renderer.domElement);

  const ambient = new THREE.HemisphereLight(0x9bb9d2, 0x071019, 0.48);
  scene.add(ambient);

  const moonLight = new THREE.DirectionalLight(0xd8e5ff, 2.0);
  moonLight.position.set(8, 10, -5);
  scene.add(moonLight);

  const earthGlow = new THREE.PointLight(0x287fce, 32, 48, 2);
  earthGlow.position.set(0, -2.7, -5.8);
  scene.add(earthGlow);

  return { scene, camera, renderer, ambient, moonLight, earthGlow };
}

export function resizeWorld(world) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  world.camera.aspect = width / height;
  world.camera.updateProjectionMatrix();
  world.renderer.setSize(width, height);
}
