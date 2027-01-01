import {
  AgXToneMapping, BackSide, BoxGeometry, DoubleSide, Group, MathUtils, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Vector3, WebGLRenderer, type Object3D,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/** Di quanto si sposta in verticale ogni pezzo quando la moka è smontata. I nomi sono quelli del modello. */
const LIFT: Record<string, number> = {
  Pomolo: 1.3, Coperchio: .96, Raccoglitore: .42, CaffeDentro: .42, Manico: .42, Piastrina: .12, Guarnizione: -.1, Macinato: -.3, Imbuto: -.52, Valvola: -1.08, Acqua: -1.08, Caldaia: -1.08,
};
const MID = 1.02;              // metà altezza della moka
const FOV = 17;
const CLOSED = 1.3, OPEN = 2.45; // mezza altezza inquadrata, montata e smontata
const SIDE = 1.28;             // mezza larghezza minima, da beccuccio a manico
const DRIFT = 4.5;             // secondi in cui gira da sola quando entra in vista, poi si ferma

/** Studio buio con pannelli luminosi: dà i riflessi al metallo senza caricare un'immagine HDR. */
function studio() {
  const s = new Scene();
  s.add(new Mesh(new BoxGeometry(20, 20, 20), new MeshBasicMaterial({ color: 0x0b0c0e, side: BackSide })));
  const panel = (w: number, h: number, pos: [number, number, number], power: number) => {
    const m = new MeshBasicMaterial({ side: DoubleSide }); m.color.setScalar(power);
    const p = new Mesh(new PlaneGeometry(w, h), m); p.position.set(...pos); p.lookAt(0, 0, 0); s.add(p);
  };
  panel(5, 11, [-8, 2, 4], 9); panel(2.2, 12, [8, 1, 3], 7); panel(9, 4, [0, 9, 2], 5); panel(3, 9, [5, 2, -8], 4); panel(3, 5, [2, 0, 9], .9);
  return s;
}

/** La moka di Sbuffo, dal vivo. Disegna solo quando `run(true)`; `spin` e `setOpen` muovono, il resto è inerzia. */
export async function createMoka(canvas: HTMLCanvasElement, src: string, calm: boolean) {
  const r = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.toneMapping = AgXToneMapping; r.toneMappingExposure = 1.25;
  const scene = new Scene(), cam = new PerspectiveCamera(FOV, 1, 1, 60), moka = new Group();
  const pm = new PMREMGenerator(r), st = studio(), env = pm.fromScene(st, .02);
  scene.environment = env.texture; scene.add(moka);
  const free = (root: Object3D) => root.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.geometry.dispose(); ([] as unknown[]).concat(m.material).forEach((x) => (x as MeshBasicMaterial).dispose()); } });
  free(st); pm.dispose();

  const parts: { o: Object3D; y: number; lift: number }[] = [];
  const dispose = () => { cancelAnimationFrame(raf); free(moka); env.dispose(); r.dispose(); };
  let raf = 0;
  try {
    const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(src);
    for (const o of [...gltf.scene.children]) { parts.push({ o, y: o.position.y, lift: LIFT[o.name] ?? 0 }); moka.add(o); }
  } catch (e) { dispose(); throw e; }
  moka.traverse((o) => {
    const m = (o as Mesh).material as MeshStandardMaterial | undefined;
    if (!m?.isMeshStandardMaterial) return;
    if (m.name.startsWith('Alluminio')) { m.metalness = 1; m.roughness = m.name === 'Alluminio' ? .2 : .36; }
  });

  let yaw = -.5, goal = -.5, open = 0, openGoal = 0, last = 0, seen = 0, running = false;
  const look = new Vector3();
  const draw = () => {
    for (const p of parts) p.o.position.y = p.y - MID + p.lift * open;
    moka.rotation.y = yaw;
    const half = Math.max(MathUtils.lerp(CLOSED, OPEN, open), SIDE / cam.aspect);
    const dist = half / Math.tan(MathUtils.degToRad(FOV / 2)), el = .16;
    cam.position.set(0, Math.sin(el) * dist, Math.cos(el) * dist); look.set(.06 * (1 - open), open * .1, 0); cam.lookAt(look);
    r.render(scene, cam);
  };
  const frame = (t: number) => {
    raf = running ? requestAnimationFrame(frame) : 0;
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    seen += dt;
    if (!calm && seen < DRIFT) goal += dt * .3 * (1 - seen / DRIFT);
    if (Math.abs(goal - yaw) + Math.abs(openGoal - open) < 1e-4) return; // ferma: niente da ridisegnare
    const k = calm ? 1 : 1 - Math.exp(-dt * 7), q = calm ? 1 : 1 - Math.exp(-dt * 4.5);
    yaw += (goal - yaw) * k; open += (openGoal - open) * q;
    draw();
  };
  return {
    resize(w: number, h: number) { if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); draw(); },
    spin(a: number) { goal += a; },
    setOpen(v: boolean) { openGoal = v ? 1 : 0; },
    run(v: boolean) { if (v === running) return; running = v; if (v) { seen = 0; last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); },
    dispose() { running = false; dispose(); },
  };
}
export type Moka = Awaited<ReturnType<typeof createMoka>>;
