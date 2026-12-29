import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import * as THREE from "three";
import { CONFIG } from "./config.js";

export function createControls(camera, renderer) {
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...CONFIG.camera.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.enablePan = false;
  controls.rotateSpeed = 0.48;
  controls.zoomSpeed = 0.72;
  controls.minDistance = CONFIG.camera.minDistance;
  controls.maxDistance = CONFIG.camera.maxDistance;
  controls.minPolarAngle = CONFIG.camera.minPolarAngle;
  controls.maxPolarAngle = CONFIG.camera.maxPolarAngle;
  controls.update();

  const initialPosition = new THREE.Vector3(...CONFIG.camera.position);
  const initialTarget = new THREE.Vector3(...CONFIG.camera.target);

  function reset() {
    camera.position.copy(initialPosition);
    controls.target.copy(initialTarget);
    controls.update();
  }

  return { controls, reset };
}
