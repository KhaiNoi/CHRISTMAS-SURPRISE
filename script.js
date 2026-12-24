import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js";

const canvas = document.querySelector("#christmas-scene");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111b25);
scene.fog = new THREE.Fog(0x111b25, 13, 34);

const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(10, 8, 13);
camera.lookAt(0, 2, 0);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

scene.add(new THREE.HemisphereLight(0xc9d9e8, 0x3b2418, 2.0));
const keyLight = new THREE.DirectionalLight(0xffd9a0, 3.2);
keyLight.position.set(-5, 10, 7);
keyLight.castShadow = true;
scene.add(keyLight);
const fireLight = new THREE.PointLight(0xff7a32, 3.5, 12);
fireLight.position.set(-3.2, 1.4, -2.7);
scene.add(fireLight);

const mat = (color, roughness = 0.8, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });
const wood = mat(0x65412e),
  darkWood = mat(0x38271f),
  wall = mat(0x34414a),
  floorMat = mat(0x79543a),
  brick = mat(0x7b3f35),
  gold = mat(0xd4ad69, 0.35, 0.55),
  cream = mat(0xe9ddc5),
  green = mat(0x174c3a),
  red = mat(0x8c2635),
  black = mat(0x182128);
function box(parent, name, size, position, material, cast = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.name = name;
  mesh.position.set(...position);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
const room = new THREE.Group();
scene.add(room);
box(room, "floor", [14, 0.35, 10], [0, -0.2, 0], floorMat);
box(room, "back wall", [14, 7, 0.3], [0, 3.3, -4.9], wall);
box(room, "left wall", [0.3, 7, 10], [-7, 3.3, 0], wall);
box(room, "rug", [7, 0.08, 5], [0, 0.02, 0.3], mat(0x9b7656));
// back wall trim
for (let x = -6.5; x <= 6.5; x += 1.3)
  box(
    room,
    "wall panel trim",
    [0.045, 4.8, 0.04],
    [x, 3.2, -4.69],
    mat(0x59616a),
    false,
  );

// Window with snowy night
box(room, "window frame", [4.2, 3.3, 0.22], [2.7, 3.7, -4.68], darkWood);
box(
  room,
  "window glass",
  [3.85, 2.95, 0.08],
  [2.7, 3.7, -4.54],
  mat(0x203b51, 0.25),
);
for (let x of [1.45, 2.7, 3.95])
  box(room, "window mullion", [0.07, 3, 0.12], [x, 3.7, -4.45], cream, false);
box(
  room,
  "window crossbar",
  [3.9, 0.07, 0.12],
  [2.7, 3.7, -4.44],
  cream,
  false,
);
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(0.35, 20, 16),
  mat(0xf2dfb4, 0.3),
);
moon.position.set(3.8, 4.6, -4.36);
room.add(moon);
for (let i = 0; i < 30; i++) {
  const s = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 6, 6),
    mat(0xe8f2ff),
  );
  s.position.set(1 + Math.random() * 3.4, 2.5 + Math.random() * 2.4, -4.35);
  room.add(s);
}

// Fireplace, mantle, logs and flame
box(room, "fireplace body", [3.4, 2.8, 0.7], [-3.4, 1.25, -4.45], brick);
box(room, "fireplace opening", [2.1, 1.55, 0.1], [-3.4, 1.05, -4.05], black);
box(room, "mantle", [3.9, 0.22, 0.9], [-3.4, 2.75, -4.35], wood);
box(room, "hearth", [3.8, 0.2, 1], [-3.4, -0.02, -4.1], darkWood);
for (let i = 0; i < 3; i++) {
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.28 + i * 0.08, 1.05 + i * 0.12, 8),
    new THREE.MeshBasicMaterial({
      color: i === 0 ? 0xffd35e : i === 1 ? 0xff8b32 : 0xff4b20,
      transparent: true,
      opacity: 0.82,
    }),
  );
  flame.position.set(-3.9 + i * 0.48, 0.75, -3.94);
  room.add(flame);
}
for (let i = 0; i < 3; i++) {
  const log = box(
    room,
    "firewood",
    [0.9, 0.12, 0.12],
    [-3.4, 0.35 + i * 0.06, -3.95],
    darkWood,
  );
  log.rotation.z = (i - 1) * 0.16;
}

// Christmas tree with tiered cones and ornaments
const tree = new THREE.Group();
tree.position.set(4.9, 0, -2.6);
room.add(tree);
const trunk = new THREE.Mesh(
  new THREE.CylinderGeometry(0.18, 0.25, 1.1, 10),
  wood,
);
trunk.position.y = 0.55;
tree.add(trunk);
for (let i = 0; i < 4; i++) {
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(1.55 - i * 0.27, 2.05, 12),
    green,
  );
  cone.position.y = 1.45 + i * 1.05;
  cone.castShadow = true;
  tree.add(cone);
}
const starShape = new THREE.Shape();
starShape.moveTo(0, 0.45);
starShape.lineTo(0.12, 0.12);
starShape.lineTo(0.43, 0.12);
starShape.lineTo(0.18, -0.08);
starShape.lineTo(0.28, -0.4);
starShape.lineTo(0, -0.2);
starShape.lineTo(-0.28, -0.4);
starShape.lineTo(-0.18, -0.08);
starShape.lineTo(-0.43, 0.12);
starShape.lineTo(-0.12, 0.12);
starShape.closePath();
const star = new THREE.Mesh(
  new THREE.ExtrudeGeometry(starShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 2,
  }),
  gold,
);
star.position.set(0, 5.05, 0);
tree.add(star);
for (let i = 0; i < 34; i++) {
  const y = 0.65 + Math.random() * 3.8,
    angle = Math.random() * Math.PI * 2,
    radius = (1.45 - (y / 5) * 0.95) * (0.85 + Math.random() * 0.15);
  const ornament = new THREE.Mesh(
    new THREE.SphereGeometry(0.09 + Math.random() * 0.045, 12, 10),
    [red, gold, cream][i % 3],
  );
  ornament.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  ornament.castShadow = true;
  tree.add(ornament);
}
const lights = [];
for (let i = 0; i < 42; i++) {
  const y = 0.7 + Math.random() * 3.8,
    angle = Math.random() * Math.PI * 2,
    r = 1.5 - (y / 5) * 0.95;
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 8, 8),
    new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0xffd27a : 0xfff0c6 }),
  );
  bulb.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
  tree.add(bulb);
  lights.push(bulb);
}

// Sofa and coffee table
box(room, "sofa base", [3.8, 0.65, 1.25], [0.2, 0.45, 2.1], mat(0x7c3d3c));
box(room, "sofa back", [3.8, 1.5, 0.45], [0.2, 1.35, 2.65], mat(0x8a4b48));
for (let x of [-1.15, 0.2, 1.45]) {
  box(room, "sofa cushion", [1.15, 0.35, 1.1], [x, 0.95, 1.95], mat(0xa5685d));
}
box(room, "coffee table top", [2.7, 0.16, 1.5], [-0.1, 0.72, 0.1], wood);
for (let x of [-1.1, 0.9])
  for (let z of [-0.4, 0.5])
    box(room, "table leg", [0.12, 0.7, 0.12], [-0.1 + x, 0.32, z], darkWood);
const cup = new THREE.Mesh(
  new THREE.CylinderGeometry(0.22, 0.18, 0.35, 20),
  cream,
);
cup.position.set(0.6, 1, 0.15);
room.add(cup);
const cocoa = new THREE.Mesh(
  new THREE.CylinderGeometry(0.17, 0.17, 0.015, 20),
  mat(0x4b2418),
);
cocoa.position.set(0.6, 1.18, 0.15);
room.add(cocoa);

// Gift boxes, one is interactive
const giftGroup = new THREE.Group();
giftGroup.position.set(-5.2, 0, 1.2);
room.add(giftGroup);
function gift(x, y, z, size, color) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  giftGroup.add(g);
  box(
    g,
    "gift-box",
    [size, size * 0.72, size],
    [0, size * 0.36, 0],
    mat(color),
  );
  box(
    g,
    "gift-ribbon-x",
    [size * 0.16, size * 0.74, size * 1.02],
    [0, size * 0.36, 0],
    gold,
    false,
  );
  box(
    g,
    "gift-ribbon-z",
    [size * 1.02, size * 0.74, size * 0.16],
    [0, size * 0.36, 0],
    gold,
    false,
  );
  box(
    g,
    "gift-lid",
    [size * 1.08, 0.16, size * 1.08],
    [0, size * 0.77, 0],
    mat(color),
  );
  const loop1 = new THREE.Mesh(
    new THREE.TorusGeometry(size * 0.18, 0.035, 8, 20, Math.PI),
    gold,
  );
  loop1.position.set(-size * 0.1, size * 0.95, 0);
  loop1.rotation.y = Math.PI / 2;
  g.add(loop1);
  const loop2 = loop1.clone();
  loop2.position.x = size * 0.1;
  loop2.rotation.y = -Math.PI / 2;
  g.add(loop2);
  return g;
}
gift(-0.15, 0, 0, 1.2, 0x7c1f30);
gift(-1.25, 0, 0.5, 0.85, 0xc39b5e);
gift(1.05, 0, 0.3, 0.7, 0x244c42);
const targetGift = gift(0, 0, -0.95, 1.45, 0x8d2336);
targetGift.name = "special-gift";

// Hanging stockings
for (let x of [-4.5, -3.7]) {
  const sock = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.12), red);
  sock.position.set(x, 2.35, -3.9);
  room.add(sock);
}

// Snow particles in scene
const snowCount = 420,
  snowGeo = new THREE.BufferGeometry(),
  snowPos = new Float32Array(snowCount * 3);
for (let i = 0; i < snowCount; i++) {
  snowPos[i * 3] = (Math.random() - 0.5) * 18;
  snowPos[i * 3 + 1] = Math.random() * 9;
  snowPos[i * 3 + 2] = (Math.random() - 0.5) * 13;
}
snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(
  snowGeo,
  new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.045,
    transparent: true,
    opacity: 0.8,
  }),
);
scene.add(snow);

function resize() {
  const w = canvas.clientWidth || innerWidth,
    h = canvas.clientHeight || innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

const raycaster = new THREE.Raycaster(),
  pointer = new THREE.Vector2();
let giftOpened = false;
function clickScene(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(targetGift, true);
  if (hits.length) openGift();
}
canvas.addEventListener("click", clickScene);
document.querySelector("#gift-hint").addEventListener("click", openGift);
function openGift() {
  if (giftOpened) return;
  giftOpened = true;
  startMusic();
  document.querySelector("#letter-section").classList.remove("hidden");
  document.querySelector("#envelope").classList.add("open");
  document
    .querySelector("#letter-section")
    .scrollIntoView({ behavior: "smooth" });
}

// Camera opening move
const start = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const t = (now - start) / 1000;
  const progress = Math.min(t / 5, 1);
  camera.position.lerpVectors(
    new THREE.Vector3(10, 8, 13),
    new THREE.Vector3(9, 7.1, 11.5),
    progress,
  );
  camera.lookAt(0, 2, 0);
  tree.rotation.y = Math.sin(t * 0.18) * 0.025;
  fireLight.intensity = 3.0 + Math.sin(t * 8) * 0.45 + Math.random() * 0.18;
  targetGift.rotation.y = Math.sin(t * 0.8) * 0.04;
  const arr = snow.geometry.attributes.position.array;
  for (let i = 0; i < snowCount; i++) {
    arr[i * 3 + 1] -= 0.012;
    if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 9;
  }
  snow.geometry.attributes.position.needsUpdate = true;
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

// Memories: the ten uploaded photos, in the same order they were received.
const memories = [
  [
    "01",
    "The Beginning",
    "จุดเริ่มต้นของเรื่องราว",
    "assets/memories/01-first-moment.webp",
  ],
  [
    "02",
    "Little Moments",
    "โมเมนต์เล็ก ๆ ที่มีความหมาย",
    "assets/memories/02-little-moment.jpeg",
  ],
  [
    "03",
    "Together",
    "ช่วงเวลาที่เราได้อยู่ด้วยกัน",
    "assets/memories/03-together.jpeg",
  ],
  [
    "04",
    "A Lovely Evening",
    "อีกหนึ่งค่ำคืนที่น่าจดจำ",
    "assets/memories/04-night-out.webp",
  ],
  [
    "05",
    "Creative Day",
    "วันที่เราได้ทำอะไรด้วยกัน",
    "assets/memories/05-creative-day.jpeg",
  ],
  [
    "06",
    "Your Smile",
    "รอยยิ้มที่อยากเก็บไว้",
    "assets/memories/06-smile.webp",
  ],
  [
    "07",
    "Silly Moments",
    "โมเมนต์ขี้เล่นของเรา",
    "assets/memories/07-silly-memory.jpeg",
  ],
  [
    "08",
    "A Cozy Moment",
    "ช่วงเวลาสบาย ๆ ที่แสนอบอุ่น",
    "assets/memories/08-cozy-moment.webp",
  ],
  [
    "09",
    "Close to You",
    "ความทรงจำใกล้ ๆ ที่แสนพิเศษ",
    "assets/memories/09-close-up.webp",
  ],
  [
    "10",
    "Still Us",
    "และยังมีเรื่องราวอีกมากมาย",
    "assets/memories/10-another-memory.webp",
  ],
];
const timeline = document.querySelector("#timeline");
memories.forEach(([n, title, note, src], i) => {
  const item = document.createElement("article");
  item.className = "memory-item";
  const figure = document.createElement("figure");
  figure.className = "polaroid";
  const img = document.createElement("img");
  img.src = src;
  img.alt = `Our memory ${n}`;
  img.loading = "lazy";
  const cap = document.createElement("figcaption");
  cap.textContent = title;
  figure.append(img, cap);
  const number = document.createElement("div");
  number.className = "memory-number";
  number.textContent = `MEMORY ${n} / 10`;
  const description = document.createElement("p");
  description.className = "memory-note";
  description.textContent = note;
  item.append(number, figure, description);
  timeline.append(item);
});
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".memory-item").forEach((el) => observer.observe(el));

document.querySelector("#memories-button").addEventListener("click", () => {
  document.querySelector("#memories-section").classList.remove("hidden");
  document
    .querySelector("#memories-section")
    .scrollIntoView({ behavior: "smooth" });
  startMusic();
});
document.querySelector("#final-button").addEventListener("click", () => {
  document.querySelector("#final-section").classList.remove("hidden");
  document
    .querySelector("#final-section")
    .scrollIntoView({ behavior: "smooth" });
  runFinale();
});
// Background music (local MP3)
const music = document.querySelector("#bg-music");
const musicPlayer = document.querySelector("#music-player");
const musicToggle = document.querySelector("#music-toggle");
let musicStarted = false;
music.volume = 0.7;
function startMusic() {
  musicPlayer.classList.remove("hidden");
  if (musicStarted) return;
  musicStarted = true;
  playMusic();
}
const musicStatus = musicPlayer.querySelector(".music-meta span");
function playMusic() {
  if (music.error) music.load(); // retry after a failed download
  music.play().catch((error) => {
    musicStarted = false;
    // Show the reason on the player so it can be diagnosed on phones and tablets.
    musicStatus.textContent =
      error.name === "NotAllowedError"
        ? "แตะ ▶ เพื่อเล่นเพลง"
        : "เล่นไม่ได้: " + error.name;
  });
}
music.addEventListener("playing", () => {
  musicStatus.textContent = "BALLCHON & Earth Yamamoto";
});
music.addEventListener("error", () => {
  musicStatus.textContent = "โหลดไฟล์เพลงไม่ได้";
});
function updateToggle() {
  musicToggle.textContent = music.paused ? "▶" : "Ⅱ";
  musicToggle.setAttribute("aria-label", music.paused ? "เล่นเพลง" : "หยุดเพลง");
}
music.addEventListener("play", updateToggle);
music.addEventListener("pause", updateToggle);
musicToggle.addEventListener("click", () => {
  if (music.paused) playMusic();
  else music.pause();
});

function runFinale() {
  const countdown = document.querySelector("#countdown"),
    message = document.querySelector("#final-message");
  const stars = document.querySelector("#stars"),
    snowLayer = document.querySelector("#final-snow");
  stars.innerHTML = "";
  snowLayer.innerHTML = "";
  for (let i = 0; i < 95; i++) {
    const s = document.createElement("i");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.width = s.style.height = 1 + Math.random() * 3 + "px";
    s.style.setProperty("--duration", 1 + Math.random() * 2.5 + "s");
    stars.append(s);
  }
  for (let i = 0; i < 38; i++) {
    const s = document.createElement("i");
    s.className = "snowflake";
    s.textContent = "❄";
    s.style.left = Math.random() * 100 + "%";
    s.style.setProperty("--fall", 7 + Math.random() * 9 + "s");
    s.style.setProperty("--drift", Math.random() * 100 - 50 + "px");
    s.style.animationDelay = -Math.random() * 12 + "s";
    snowLayer.append(s);
  }
  countdown.classList.remove("hidden");
  message.classList.add("hidden");
  let n = 5;
  countdown.textContent = n;
  const timer = setInterval(() => {
    n--;
    if (n > 0) {
      countdown.textContent = n;
    } else {
      clearInterval(timer);
      countdown.classList.add("hidden");
      message.classList.remove("hidden");
    }
  }, 1000);
}
