export function updateLighting(world, elapsedSeconds) {
  // A subtle slow variation keeps the blue Earthshine from feeling completely static.
  const pulse = 0.96 + Math.sin(elapsedSeconds * 0.22) * 0.04;
  world.earthGlow.intensity = 32 * pulse;
}
