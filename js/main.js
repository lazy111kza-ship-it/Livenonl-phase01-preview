import * as THREE from "three";
import { createWorld, resizeWorld } from "./world.js";
import { createSpace } from "./space.js";
import { createControls } from "./controls.js";
import { updateLighting } from "./lighting.js";
import { createPerformanceMonitor } from "./performance.js";

const container = document.querySelector("#scene-container");
const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#error-message");
const qualityLabel = document.querySelector("#quality-label");

async function start() {
  let world;

  try {
    world = createWorld(container);
  } catch (error) {
    console.error("WebGL initialization failed:", error);
    errorMessage.hidden = false;
    loading.classList.add("is-hidden");
    return;
  }

  try {
    const space = await createSpace(world.scene);
    const { controls, reset } = createControls(world.camera, world.renderer);
    const performanceMonitor = createPerformanceMonitor(world.renderer, qualityLabel);

    document.querySelector("#reset-camera").addEventListener("click", reset);

    const clock = new THREE.Clock();
    let animationFrame = 0;

    function animate(now) {
      animationFrame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      space.earthGroup.rotation.y = Math.sin(elapsed * 0.018) * 0.025;
      if (space.earthGroup.userData.clouds) {
        space.earthGroup.userData.clouds.rotation.y += 0.000035;
      }
      space.moonGroup.rotation.y = Math.sin(elapsed * 0.025) * 0.035;

      controls.update();
      updateLighting(world, elapsed);
      performanceMonitor.update(now);
      world.renderer.render(world.scene, world.camera);
    }

    window.addEventListener("resize", () => resizeWorld(world), { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(animationFrame);
      else animationFrame = requestAnimationFrame(animate);
    });

    animate(performance.now());
    requestAnimationFrame(() => loading.classList.add("is-hidden"));
  } catch (error) {
    console.error("Scene setup failed:", error);
    errorMessage.hidden = false;
    loading.classList.add("is-hidden");
  }
}

start();
