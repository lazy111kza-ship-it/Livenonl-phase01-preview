import * as THREE from "three";
import { CONFIG } from "./config.js";

const TEXTURES = {
  earth: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg",
  earthNormal: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg",
  clouds: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png",
  moon: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/moon_1024.jpg"
};

function loadTexture(loader, url, color = false) {
  return new Promise((resolve) => {
    loader.load(url, (texture) => {
      if (color) texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      resolve(texture);
    }, undefined, () => resolve(null));
  });
}

function createAtmosphere(radius, color, intensity) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(color) },
      intensity: { value: intensity }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      uniform float intensity;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float fresnel = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 3.0);
        float alpha = fresnel * intensity;
        gl_FragColor = vec4(glowColor, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 72, 48), material);
}

export async function createSpace(scene) {
  const loader = new THREE.TextureLoader();
  const [earthMap, earthNormal, cloudMap, moonMap] = await Promise.all([
    loadTexture(loader, TEXTURES.earth, true),
    loadTexture(loader, TEXTURES.earthNormal, false),
    loadTexture(loader, TEXTURES.clouds, false),
    loadTexture(loader, TEXTURES.moon, true)
  ]);

  const earthGroup = new THREE.Group();
  earthGroup.position.set(...CONFIG.space.earthPosition);
  scene.add(earthGroup);

  const earthMaterial = new THREE.MeshStandardMaterial({
    color: earthMap ? 0xffffff : 0x286a9c,
    map: earthMap || null,
    normalMap: earthNormal || null,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.92,
    metalness: 0
  });
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(CONFIG.space.earthRadius, 96, 64),
    earthMaterial
  );
  earth.rotation.set(0.08, -0.5, 0.02);
  earthGroup.add(earth);

  if (cloudMap) {
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(CONFIG.space.earthRadius * 1.003, 96, 64),
      new THREE.MeshStandardMaterial({
        map: cloudMap,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    clouds.rotation.copy(earth.rotation);
    earthGroup.add(clouds);
    earthGroup.userData.clouds = clouds;
  }

  const atmosphere = createAtmosphere(CONFIG.space.earthRadius * 1.035, 0x2d9dff, 1.65);
  earthGroup.add(atmosphere);

  const moonGroup = new THREE.Group();
  moonGroup.position.set(...CONFIG.space.moonPosition);
  scene.add(moonGroup);
  const moonMaterial = new THREE.MeshStandardMaterial({
    color: moonMap ? 0xffffff : 0xbfc4c8,
    map: moonMap || null,
    roughness: 1,
    metalness: 0
  });
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(CONFIG.space.moonRadius, 64, 48),
    moonMaterial
  );
  moon.rotation.set(0.18, -0.4, 0.12);
  moonGroup.add(moon);
  moonGroup.add(createAtmosphere(CONFIG.space.moonRadius * 1.025, 0xa9c9ed, 0.16));

  createStars(scene);

  return { earthGroup, moonGroup };
}

function createStars(scene) {
  const count = CONFIG.space.starCount;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const radius = 65 + Math.random() * 45;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi);
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    sizes[i] = 0.35 + Math.random() * 0.8;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
  const material = new THREE.PointsMaterial({
    color: 0xcbd8e8,
    size: 0.085,
    transparent: true,
    opacity: 0.58,
    sizeAttenuation: true,
    depthWrite: false
  });
  const stars = new THREE.Points(geometry, material);
  scene.add(stars);
  return stars;
}
