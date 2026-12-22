import * as THREE from "three";

const rand = (a, b) => a + Math.random() * (b - a);
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y, z) {
  const i = [Math.floor(x), Math.floor(y), Math.floor(z)], f = [x - i[0], y - i[1], z - i[2]].map(t => t * t * (3 - 2 * t));
  const L = THREE.MathUtils.lerp, h = (a, b, c) => hash(i[0] + a, i[1] + b, i[2] + c);
  const q = c => L(L(h(0, 0, c), h(1, 0, c), f[0]), L(h(0, 1, c), h(1, 1, c), f[0]), f[1]);
  return L(q(0), q(1), f[2]);
}
const fbm = (x, y, z) => noise(x, y, z) * .55 + noise(x * 2.1, y * 2.1, z * 2.1) * .3 + noise(x * 4.3, y * 4.3, z * 4.3) * .15;

// Seamless procedural surface: sample noise on the sphere itself.
function surface(paint) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128;
  const g = c.getContext("2d"), img = g.createImageData(256, 128);
  for (let j = 0; j < 128; j++) for (let i = 0; i < 256; i++) {
    const lat = (j / 127 - .5) * Math.PI, lon = i / 256 * Math.PI * 2;
    const x = Math.cos(lat) * Math.cos(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.sin(lon);
    img.data.set([...paint(x, y, z), 255], (j * 256 + i) * 4);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const hex = h => [h >> 16, (h >> 8) & 255, h & 255];
const mix = (a, b, t) => hex(a).map((v, k) => v + (hex(b)[k] - v) * Math.min(1, Math.max(0, t)));
const rocky = (a, b, s) => (x, y, z) => mix(a, b, (fbm(x * s, y * s, z * s) - .3) * 2.2);
const bands = (a, b, n) => (x, y, z) => mix(a, b, .5 + .5 * Math.sin(y * n + fbm(x * 3, y * 9, z * 3) * 4));
const earth = (x, y, z) => Math.abs(y) > .9 ? hex(0xeef6ff) : fbm(x * 2.3 + 5, y * 2.3, z * 2.3) > .53
  ? mix(0x2f7d43, 0x9b8655, (noise(x * 7, y * 7, z * 7) - .3) * 2) : mix(0x0b2f6b, 0x1668b0, fbm(x * 4, y * 4, z * 4));

// name, size, orbit radius, speed, texture, atmosphere colour
const PLANETS = [
  ["Mercury", .7, 8, .34, rocky(0x55504c, 0xbdb3a8, 6)],
  ["Venus", 1.1, 11.5, .25, rocky(0xb9772f, 0xf3d9a0, 3), 0xffc870],
  ["Earth", 1.2, 15.5, .2, earth, 0x4aa8ff],
  ["Mars", .9, 19.5, .16, rocky(0x6e2a18, 0xd8703f, 4), 0xff7a4a],
  ["Jupiter", 2.8, 26, .09, bands(0x9a6a48, 0xead9bd, 17)],
  ["Saturn", 2.3, 33, .065, bands(0xb59a68, 0xf0dfb2, 13)],
  ["Uranus", 1.6, 39, .045, bands(0x78c6cf, 0xa9e6e8, 6), 0x8ff0ff],
  ["Neptune", 1.55, 45, .034, bands(0x2745b8, 0x5b86e8, 8), 0x5c85ff],
];

function glowSprite(color, size, opacity) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "#fff"); r.addColorStop(.25, "#ffffff88"); r.addColorStop(1, "#ffffff00");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size); return s;
}

export function createSpace(canvas, mobile) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 1, 3000);
  const sphere = new THREE.SphereGeometry(1, mobile ? 32 : 48, mobile ? 24 : 32);
  const time = { value: 0 };

  const sun = new THREE.Mesh(sphere, new THREE.ShaderMaterial({
    uniforms: { time },
    vertexShader: "varying vec3 p; void main(){p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform float time; varying vec3 p;
      void main(){ float n=sin(p.x*11.+time+sin(p.y*9.-time*.7)*2.)*sin(p.z*13.-time*.8+sin(p.x*7.)*2.);
      gl_FragColor=vec4(mix(vec3(1.,.42,.05),vec3(1.,.88,.45),.55+.45*n),1.);}`,
  }));
  sun.scale.setScalar(4.6);
  const corona = glowSprite(0xff9a30, 24, .85), flare = glowSprite(0xff5a20, 16, .4);
  scene.add(sun, corona, flare, new THREE.AmbientLight(0x8890cc, 1.2), new THREE.PointLight(0xfff0d8, 3, 0, 0));

  const orbitMat = new THREE.LineBasicMaterial({ color: 0x8fa8ff, transparent: true, opacity: .17 });
  const planets = PLANETS.map(([name, size, radius, speed, paint, atmo]) => {
    const points = Array.from({ length: 129 }, (_, i) => new THREE.Vector3(Math.cos(i / 64 * Math.PI) * radius, 0, Math.sin(i / 64 * Math.PI) * radius));
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), orbitMat));
    const group = new THREE.Group(), body = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({ map: surface(paint), roughness: 1 }));
    body.scale.setScalar(size); group.add(body); scene.add(group);
    if (atmo) {
      const halo = new THREE.Mesh(sphere, new THREE.ShaderMaterial({
        uniforms: { c: { value: new THREE.Color(atmo) } }, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: "varying vec3 n; void main(){n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: "uniform vec3 c; varying vec3 n; void main(){gl_FragColor=vec4(c, pow(abs(n.z),2.)*1.6);}",
      }));
      halo.scale.setScalar(size * 1.22); group.add(halo);
    }
    let clouds;
    if (name === "Earth") {
      const map = surface((x, y, z) => { const v = Math.max(0, fbm(x * 4, y * 7, z * 4) - .48) * 900; return [v, v, v]; });
      clouds = new THREE.Mesh(sphere, new THREE.MeshLambertMaterial({ alphaMap: map, transparent: true, depthWrite: false }));
      clouds.scale.setScalar(size * 1.03); group.add(clouds);
    }
    if (name === "Saturn") {
      const geo = new THREE.RingGeometry(size * 1.35, size * 2.3, 96, 8), p = geo.attributes.position, uv = geo.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (Math.hypot(p.getX(i), p.getY(i)) - size * 1.35) / (size * .95), .5);
      const c = document.createElement("canvas"); c.width = 128; c.height = 1;
      const g = c.getContext("2d");
      for (let i = 0; i < 128; i++) { g.fillStyle = `rgba(225,205,165,${i > 78 && i < 88 ? .08 : .35 + noise(i * .25, 0, 0) * .6})`; g.fillRect(i, 0, 1, 1); }
      const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
      const ring = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.set(-Math.PI / 2 + .42, .2, 0); group.add(ring);
    }
    return { group, body, clouds, radius, speed, angle: rand(0, 6.28) };
  });

  // Stars and dust share one twinkle shader.
  function cloud(count, inner, outer, sizes, color) {
    const pos = [], size = [], phase = [], v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      v.randomDirection().multiplyScalar(rand(inner, outer)); pos.push(v.x, v.y, v.z);
      size.push(rand(...sizes)); phase.push(rand(0, 6.28));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("size", new THREE.Float32BufferAttribute(size, 1));
    geo.setAttribute("phase", new THREE.Float32BufferAttribute(phase, 1));
    const points = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: { time, c: { value: new THREE.Color(color) }, dpr: { value: renderer.getPixelRatio() } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: "attribute float size,phase; uniform float time,dpr; varying float a; void main(){a=.65+.35*sin(time*1.7+phase); gl_PointSize=size*dpr; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform vec3 c; varying float a; void main(){float d=length(gl_PointCoord-.5); gl_FragColor=vec4(c,smoothstep(.5,.05,d)*a);}",
    }));
    scene.add(points); return points;
  }
  const k = mobile ? .35 : 1;
  const far = cloud(3500 * k, 600, 1200, [.8, 1.8], 0xbfcaff), near = cloud(700 * k, 300, 600, [1.5, 3], 0xffffff);
  const dust = cloud(350 * k, 12, 110, [1, 2.6], 0x71e7f2);

  let w = 1, h = 1, anchor = { x: .5, y: .5 };
  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const r = document.querySelector(".cosmos")?.getBoundingClientRect();
    if (r) anchor = { x: (r.left + r.width / 2) / w, y: Math.min(.8, (r.top + window.scrollY + r.height / 2) / h) };
  }

  const look = { x: 0, y: 0, s: 0 };
  function render(dt, pointer) {
    time.value += dt;
    const ease = dt ? Math.min(1, dt * 3) : 1;
    look.x += (pointer.x - look.x) * ease; look.y += (pointer.y - look.y) * ease;
    look.s += (Math.min(1, window.scrollY / h) - look.s) * ease;
    // Hero: Sun sits where the original planet was. Further down: drifts to centre.
    const px = THREE.MathUtils.lerp(anchor.x, .5, look.s), py = THREE.MathUtils.lerp(anchor.y, .5, look.s);
    const span = w > 800 ? Math.min(w * .68, 1050) : w * 1.25;
    const dist = h * 96 / (.828 * span), tilt = .48 + look.s * .22 + look.y * .05;
    camera.position.set(Math.sin(look.x * .09) * dist, Math.sin(tilt) * dist, Math.cos(tilt) * dist);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(w, h, (.5 - px) * w, (.5 - py) * h, w, h);
    for (const p of planets) {
      p.angle += p.speed * dt;
      p.group.position.set(Math.cos(p.angle) * p.radius, 0, -Math.sin(p.angle) * p.radius);
      p.body.rotation.y += dt * .35;
      if (p.clouds) p.clouds.rotation.y += dt * .5;
    }
    const t = time.value;
    corona.scale.setScalar(24 + Math.sin(t * 1.3) * 1.2);
    flare.scale.set(19 + Math.sin(t * .7) * 5, 12 + Math.cos(t * .9) * 3, 1);
    flare.material.rotation = t * .08;
    far.rotation.y = t * .002 + look.x * .01; near.rotation.y = t * .004 + look.x * .03;
    near.rotation.x = window.scrollY * .00004 + look.y * .02; dust.rotation.y = t * .015;
    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.alphaMap?.dispose(); o.material?.dispose(); });
    renderer.dispose();
  }
  return { resize, render, dispose };
}
