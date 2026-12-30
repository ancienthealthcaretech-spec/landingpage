import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type Mood = "vata" | "pitta" | "kapha" | "steady";
const WICKS = 5;
// How the flame behaves: sway, speed, height, width.
const moods: Record<Mood, [number, number, number, number]> = {
  vata: [0.34, 9, 0.85, 0.85],
  pitta: [0.05, 5, 1.75, 1.15],
  kapha: [0.03, 1.2, 0.5, 1.05],
  steady: [0.02, 1.6, 1, 1],
};

const turned = (points: [number, number][], segments = 96) => new T.LatheGeometry(points.map(([r, y]) => new T.Vector2(r, y)), segments);

/** Smooths a hand-drawn profile, so the turned brass has soft shoulders. */
const smooth = (points: [number, number][], n: number) =>
  new T.SplineCurve(points.map(([r, y]) => new T.Vector2(r, y))).getPoints(n).map((p) => [Math.max(p.x, 0), p.y] as [number, number]);

/** The dish, drawn out into a lip at each wick. */
function dish() {
  const g = turned([[0.12, 0], [0.4, 0.03], [0.85, 0.16], [1.08, 0.34], [1.13, 0.4], [1.09, 0.42], [1.03, 0.36], [0.8, 0.25], [0.1, 0.2]], 200);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
    if (r < 0.7) continue;
    const step = (Math.PI * 2) / WICKS;
    const off = Math.abs(((Math.atan2(x, z) % step) + step * 1.5) % step - step / 2);
    const pull = 1 + 0.27 * Math.exp(-((off / 0.13) ** 2)) * ((r - 0.7) / 0.43);
    p.setX(i, x * pull); p.setZ(i, z * pull);
  }
  g.computeVertexNormals();
  return g;
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,178,84,.72)");
  g.addColorStop(0.3, "rgba(255,112,34,.2)");
  g.addColorStop(1, "rgba(255,90,20,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(c);
}

/** A nilavilakku, Kerala's standing brass lamp. Throws if the browser has no WebGL. */
export function createLamp(host: HTMLElement, still: boolean, onLit: (count: number) => void) {
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setClearColor("#0f281d");
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  host.append(renderer.domElement);

  const scene = new T.Scene();
  const env = new T.PMREMGenerator(renderer);
  const room = env.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environment = room;
  scene.environmentIntensity = 0.42;
  const camera = new T.PerspectiveCamera(28, 1, 0.1, 50);

  const brass = new T.MeshStandardMaterial({ color: "#d9a441", metalness: 1, roughness: 0.27, side: T.DoubleSide });
  const lamp = new T.Group();
  scene.add(lamp);
  const add = (g: T.BufferGeometry, y = 0, m: T.Material = brass) => { const o = new T.Mesh(g, m); o.position.y = y; lamp.add(o); return o; };

  // Stepped foot, ringed stem, dish, then the finial.
  add(turned([[0, 0], [1.02, 0], [1.05, 0.05], [1.02, 0.1], [0.93, 0.12], [0.9, 0.2], [0.8, 0.23], [0.62, 0.3], [0.42, 0.44], [0.26, 0.62], [0.2, 0.72]]));
  const ring = (y: number, r: number, t: number) => { add(new T.TorusGeometry(r, t, 20, 72), y).rotation.x = Math.PI / 2; };
  ring(0.74, 0.17, 0.085);
  add(turned(smooth([[0.13, 0.76], [0.12, 0.9], [0.25, 1.08], [0.23, 1.2], [0.1, 1.38], [0.09, 1.6], [0.15, 1.76], [0.1, 1.9], [0.12, 2.1]], 70)));
  ring(1.44, 0.11, 0.05); ring(1.95, 0.12, 0.05); ring(2.08, 0.16, 0.06);
  add(dish(), 2.1);
  add(new T.CircleGeometry(0.93, 64).rotateX(-Math.PI / 2), 2.4, new T.MeshStandardMaterial({ color: "#7a4a08", metalness: 0.35, roughness: 0.08 }));
  add(turned(smooth([[0.11, 2.3], [0.1, 2.52], [0.2, 2.68], [0.2, 2.78], [0.08, 2.92], [0.08, 3.02], [0.17, 3.16], [0.15, 3.28], [0.05, 3.46], [0.02, 3.72], [0, 3.8]], 80)));
  ring(2.55, 0.11, 0.04); ring(2.96, 0.09, 0.035);

  // Flames share one shape; each bends and flickers on its own beat.
  const shape = turned(smooth([[0, 0], [0.062, 0.05], [0.082, 0.13], [0.055, 0.27], [0.02, 0.4], [0, 0.48]], 30), 20);
  const glow = glowTexture();
  const cotton = new T.MeshStandardMaterial({ color: "#e9dcc0", roughness: 1 });
  const flames = Array.from({ length: WICKS }, (_, i) => {
    const a = (i / WICKS) * Math.PI * 2;
    const at = new T.Vector3(Math.sin(a) * 1.33, 2.55, Math.cos(a) * 1.33);
    const wick = new T.Mesh(new T.CylinderGeometry(0.022, 0.03, 0.42, 10), cotton);
    wick.position.set(Math.sin(a) * 1.18, 2.47, Math.cos(a) * 1.18);
    wick.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(Math.sin(a), 0.32, Math.cos(a)).normalize());
    const u = { t: { value: 0 }, sway: { value: 0 }, seed: { value: i * 2.4 } };
    const flame = new T.Mesh(shape, new T.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false,
      vertexShader: `uniform float t, sway, seed; varying float h; varying vec3 n, v;
        void main() { h = position.y / .48; vec3 p = position;
          float s = sin(t + seed) * .6 + sin(t * 2.3 + seed * 3.) * .4;
          p.x += (s + .5) * sway * h * h; p.z += cos(t * 1.4 + seed) * sway * .5 * h * h; p.y *= 1. - abs(s) * sway * .5;
          vec4 m = modelViewMatrix * vec4(p, 1.); v = normalize(-m.xyz); n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * m; }`,
      fragmentShader: `varying float h; varying vec3 n, v;
        void main() { float f = pow(abs(dot(normalize(n), normalize(v))), 1.1);
          vec3 c = mix(vec3(1., .5, .08), vec3(1., .95, .72), smoothstep(.25, .85, f) * (1. - h * .4));
          c = mix(vec3(.25, .35, .9), c, smoothstep(.0, .16, h)); gl_FragColor = vec4(c, smoothstep(.0, .5, f) * smoothstep(1.02, .75, h)); }`,
    }));
    flame.position.copy(at);
    const halo = new T.Sprite(new T.SpriteMaterial({ map: glow, blending: T.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false }));
    halo.position.copy(at).y += 0.2;
    const light = new T.PointLight("#ffab4a", 0, 5, 1.6);
    light.position.copy(at).y += 0.25;
    const touch = new T.Mesh(new T.SphereGeometry(0.36), new T.MeshBasicMaterial({ visible: false }));
    touch.position.copy(at); touch.userData.i = i;
    lamp.add(wick, flame, halo, light, touch);
    return { flame, halo, light, touch, u, lit: i === 0, size: i === 0 ? 1 : 0 };
  });

  let mood: Mood = "steady";
  const now = [...moods.steady];
  let spin = 0, angle = 0, held = false, moved = 0, lastX = 0, touched = false, clock = 0, last = 0, frame = 0, visible = false;

  function draw(ms: number) {
    const dt = Math.min((ms - last) / 1000 || 0, 0.05);
    last = ms;
    const ease = still ? 1 : 1 - Math.exp(-dt * 3.2);
    moods[mood].forEach((m, k) => { now[k] += (m - now[k]) * ease; });
    clock += dt * now[1];
    if (!held) { spin *= Math.exp(-dt * 2.4); angle += still ? 0 : spin + (touched ? 0 : dt * 0.16); }
    lamp.rotation.y = angle;
    for (const f of flames) {
      f.size += ((f.lit ? 1 : 0) - f.size) * (still ? 1 : 1 - Math.exp(-dt * 6));
      const flick = 1 + Math.sin(clock * 1.7 + f.u.seed.value) * now[0] * 0.5;
      f.u.t.value = clock; f.u.sway.value = now[0];
      f.flame.scale.set(now[3] * f.size, now[2] * f.size, now[3] * f.size);
      f.flame.visible = f.halo.visible = f.size > 0.02;
      f.flame.rotation.y = -angle; // wind comes from one side, whichever way the lamp is turned
      f.halo.scale.setScalar(1.15 * f.size * (0.6 + now[2] * 0.4) * flick);
      f.light.intensity = 2.1 * f.size * now[2] * flick;
    }
    renderer.render(scene, camera);
  }
  const loop = (ms: number) => { draw(ms); frame = requestAnimationFrame(loop); };
  const refresh = () => { if (still) draw(performance.now()); };
  const run = () => { cancelAnimationFrame(frame); if (visible && !still) { last = performance.now(); frame = requestAnimationFrame(loop); } else refresh(); };

  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const far = Math.max(9.4, 7.4 / camera.aspect);
    camera.position.set(0, 2 + far * 0.2, far);
    camera.lookAt(0, 1.98, 0);
    camera.updateProjectionMatrix();
    draw(performance.now());
  });
  size.observe(host);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  seen.observe(host);

  const canvas = renderer.domElement;
  const ray = new T.Raycaster();
  const count = () => onLit(flames.filter((f) => f.lit).length);
  const down = (e: PointerEvent) => { held = touched = true; moved = 0; spin = 0; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!held) return;
    const d = e.clientX - lastX;
    lastX = e.clientX; moved += Math.abs(d); spin = d * 0.008; angle += spin;
    refresh();
  };
  const up = (e: PointerEvent) => {
    if (held && moved < 6 && e.type === "pointerup") {
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
      const hit = ray.intersectObjects(flames.map((f) => f.touch))[0];
      if (hit) { const f = flames[hit.object.userData.i]; f.lit = !f.lit; count(); refresh(); }
    }
    held = false;
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  return {
    setMood(m: Mood) { mood = m; refresh(); },
    /** Lights the wicks one after another. */
    light(on: boolean) { flames.forEach((f, i) => setTimeout(() => { f.lit = on; count(); refresh(); }, still ? 0 : i * 160)); },
    dispose() {
      cancelAnimationFrame(frame); size.disconnect(); seen.disconnect();
      scene.traverse((o) => { if (o instanceof T.Mesh) { o.geometry.dispose(); o.material.dispose(); } });
      glow.dispose(); room.dispose(); env.dispose(); renderer.dispose(); canvas.remove();
    },
  };
}
