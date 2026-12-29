export const CONFIG = {
  renderer: {
    maxPixelRatio: 1.5,
    minPixelRatio: 0.85,
    adaptive: true,
    targetFrameMs: 18.5
  },
  camera: {
    fov: 42,
    near: 0.1,
    far: 180,
    position: [0, 3.2, 17],
    target: [0, 0.1, 0],
    minDistance: 8,
    maxDistance: 38,
    minPolarAngle: 0.22,
    maxPolarAngle: Math.PI * 0.88
  },
  space: {
    earthPosition: [0, -16.8, -15.5],
    earthRadius: 16,
    moonPosition: [9.3, 5.2, -13.5],
    moonRadius: 2.15,
    starCount: 950
  }
};
