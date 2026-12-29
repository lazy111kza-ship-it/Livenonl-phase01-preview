import { CONFIG } from "./config.js";

export function createPerformanceMonitor(renderer, labelElement) {
  let frames = 0;
  let lastCheck = performance.now();
  let currentRatio = Math.min(window.devicePixelRatio || 1, CONFIG.renderer.maxPixelRatio);
  let mode = "HIGH";

  function update(now) {
    frames++;
    const elapsed = now - lastCheck;
    if (elapsed < 2200) return;

    const fps = (frames * 1000) / elapsed;
    frames = 0;
    lastCheck = now;

    if (!CONFIG.renderer.adaptive) return;

    let nextMode = mode;
    if (fps < 43 && currentRatio > CONFIG.renderer.minPixelRatio) {
      currentRatio = Math.max(CONFIG.renderer.minPixelRatio, currentRatio - 0.15);
      nextMode = "BALANCED";
    } else if (fps > 57 && currentRatio < CONFIG.renderer.maxPixelRatio) {
      currentRatio = Math.min(CONFIG.renderer.maxPixelRatio, currentRatio + 0.1);
      nextMode = "HIGH";
    }

    if (nextMode !== mode || fps < 43 || fps > 57) {
      renderer.setPixelRatio(currentRatio);
      renderer.setSize(window.innerWidth, window.innerHeight);
      mode = nextMode;
      if (labelElement) labelElement.textContent = `ADAPTIVE · ${mode}`;
    }
  }

  return { update };
}
