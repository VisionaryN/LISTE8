import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { Water } from 'three/examples/jsm/objects/Water.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { makeTextures } from './textures.js';
import { buildWorld, meshStats } from './world.js';
import { MeshoptSimplifier } from 'meshoptimizer';
import { Player } from './player.js';
import { Input } from './input.js';
import { Sfx } from './audio.js';
import * as M from './mapdata.js';

const $ = (id) => document.getElementById(id);
const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900);
const PRESETS = {
  pc: { mobile: false, texSize: 512, shadowMap: 4096, shadowArea: 45, pixelRatio: Math.min(devicePixelRatio, 2), post: true, ao: true, water: 'mirror', far: 4500, fog: 0.00026 },
  phone: { mobile: true, texSize: 256, shadowMap: 1024, shadowArea: 25, pixelRatio: Math.min(devicePixelRatio, 1.3), post: false, ao: false, water: 'simple', far: 2200, fog: 0.0008 },
};
let pref = null; try { pref = localStorage.getItem('larvotto-quality'); } catch {}
let chosen = pref || (isPhone ? 'phone' : 'pc');
const setChoice = (k) => { chosen = k; for (const b of document.querySelectorAll('[data-q]')) b.setAttribute('aria-pressed', b.dataset.q === k); $('help-pc').hidden = k !== 'pc' && !matchMedia('(pointer: fine)').matches; $('help-phone').hidden = !(k === 'phone' || matchMedia('(pointer: coarse)').matches); };
for (const b of document.querySelectorAll('[data-q]')) b.addEventListener('click', () => setChoice(b.dataset.q));
setChoice(chosen);

const sfx = new Sfx();
$('play').addEventListener('click', () => {
  try { localStorage.setItem('larvotto-quality', chosen); } catch {}
  sfx.init(); sfx.resume();
  $('start').classList.add('loading'); $('play').textContent = 'Chargement de la map…';
  setTimeout(() => MeshoptSimplifier.ready.catch(() => {}).then(() => start(PRESETS[chosen])), 30);
});

function start(q) {
  const canvas = $('c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !q.post, powerPreference: 'high-performance' });
  renderer.setPixelRatio(q.pixelRatio); renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.62;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = q.mobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, q.far);
  scene.fog = new THREE.FogExp2(0xb9cde0, q.fog);

  // Ciel : HDRI photographique (Poly Haven « kloofendal_48d_partly_cloudy », CC0), soleil à 48° au sud-ouest au-dessus de la mer.
  // En attendant son chargement : dégradé bleu + ciel physique pour l'éclairage d'ambiance.
  const sun = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 48), -1.91);
  let skyMesh;
  {
    const g = new THREE.SphereGeometry(100, 32, 16), p = g.attributes.position, col = new Float32Array(p.count * 3);
    const zen = new THREE.Color(0.09, 0.27, 0.78), hor = new THREE.Color(0.62, 0.80, 1.0), low = new THREE.Color(0.45, 0.62, 0.82), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const e = p.getY(i) / 100; if (e >= 0) c.copy(hor).lerp(zen, Math.pow(e, 0.55)); else c.copy(low); c.multiplyScalar(1.7); col.set([c.r, c.g, c.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    skyMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false }));
    skyMesh.renderOrder = -1; skyMesh.frustumCulled = false; skyMesh.onBeforeRender = (r, sc, cam) => skyMesh.matrixWorld.setPosition(cam.position); scene.add(skyMesh);
    const pm = new THREE.PMREMGenerator(renderer); const envScene = new THREE.Scene(); const s2 = new Sky(); s2.scale.setScalar(10000);
    const su = s2.material.uniforms; su.turbidity.value = 0.9; su.rayleigh.value = 3.6; su.mieCoefficient.value = 0.0018; su.mieDirectionalG.value = 0.86; su.sunPosition.value.copy(sun);
    envScene.add(s2); scene.environment = pm.fromScene(envScene, 0.02).texture; scene.environmentIntensity = 0.7; pm.dispose();
  }
  {
    // soleil de l'HDRI : u = 0,5947, élévation 48,2° → rotation autour de y pour l'aligner sur la lumière directionnelle
    const phiTex = (0.5947 - 0.5) * Math.PI * 2, phiSun = Math.atan2(sun.z, sun.x);
    const rot = window.__skyRot ?? (phiTex - phiSun);
    // image du ciel encodée en sRGB (valeurs HDR ÷ 2,4) : on rend l'intensité via backgroundIntensity
    new THREE.TextureLoader().load(q.mobile ? 'assets/sky_1k.jpg' : 'assets/sky_2k.jpg', (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping; tex.colorSpace = THREE.SRGBColorSpace;
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromEquirectangular(tex).texture; pm.dispose();
      scene.environmentIntensity = window.__envI ?? 1.3;
      scene.environmentRotation.set(0, rot, 0); scene.backgroundRotation.set(0, rot, 0);
      scene.background = tex; scene.backgroundIntensity = window.__bgI ?? (q.post ? 2.0 : 1.6);
      skyMesh.visible = false; window.__skyReady = true;
    });
  }
  const dl = new THREE.DirectionalLight(0xfff0dc, 3.4); dl.castShadow = true;
  dl.shadow.mapSize.set(q.shadowMap, q.shadowMap);
  const A = q.shadowArea; Object.assign(dl.shadow.camera, { left: -A, right: A, top: A, bottom: -A, near: 1, far: 400 });
  dl.shadow.bias = -0.0003; dl.shadow.normalBias = 0.03; scene.add(dl, dl.target);
  scene.add(new THREE.HemisphereLight(0xcfe4ff, 0xc2a27c, 0.25));

  const T = makeTextures(q);
  const world = buildWorld(scene, T, q);
  console.log(`meshoptimizer : ${meshStats.before} → ${meshStats.after} triangles`);

  // Mer
  let water;
  if (q.water === 'mirror') {
    water = new Water(new THREE.PlaneGeometry(8000, 8000), { textureWidth: 1024, textureHeight: 1024, waterNormals: T.waterNormals, sunDirection: sun.clone(), sunColor: 0xfff1dd, waterColor: 0x0a7a8a, distortionScale: 2.0, fog: true, alpha: 0.74 });
    water.material.transparent = true; water.material.uniforms.size.value = 3;
    water.material.fragmentShader = water.material.fragmentShader.replace('float rf0 = 0.3;', 'float rf0 = 0.08;').replace('reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance)', 'reflectionSample * 0.75 * vec3(0.72, 0.9, 1.0) + reflectionSample * specularLight ), reflectance * 0.8)');
  } else {
    T.waterNormals.repeat.set(400, 400);
    water = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), new THREE.MeshStandardMaterial({ color: 0x0e6a80, roughness: 0.06, metalness: 0.2, normalMap: T.waterNormals, normalScale: new THREE.Vector2(0.5, 0.5), transparent: true, opacity: 0.86 }));
  }
  water.rotation.x = -Math.PI / 2; water.position.y = M.WATER; scene.add(water);

  // Post-traitement « cinéma » (PC)
  let composer = null;
  if (q.post) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    if (q.ao) { const ao = new GTAOPass(scene, camera, innerWidth, innerHeight); ao.blendIntensity = 0.7; ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1, scale: 1 }); composer.addPass(ao); }
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.12, 0.35, 2.5));
    composer.addPass(new OutputPass());
    composer.addPass(new ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c=texture2D(tDiffuse,vUv); vec3 col=c.rgb;
          float l=dot(col,vec3(0.299,0.587,0.114)); col=mix(vec3(l),col,1.25);           // saturation
          col=col*vec3(1.03,1.0,0.96);                                                     // chaud
          col=mix(col, col*col*(3.0-2.0*col), 0.25);                                        // contraste
          vec2 d=vUv-0.5; col*=1.0-dot(d,d)*0.55;                                           // vignette
          gl_FragColor=vec4(col,c.a); }`,
    }));
    composer.addPass(new SMAAPass(innerWidth * q.pixelRatio, innerHeight * q.pixelRatio));
  }

  // Joueur
  const ui = makeUI(world);
  const input = new Input(canvas, ui); window.__input = input;
  const player = new Player(scene, world, {
    deckTex: T.deck,
    onCombo: (c) => ui.combo(c),
    onBank: (n, c) => { ui.popup('+' + Math.round(n).toLocaleString('fr-FR')); ui.score(player.score); },
    onLost: () => ui.popup('Combo perdu', true),
    onEvent: (e, d) => {
      if (e === 'pop') sfx.pop(); else if (e === 'land') sfx.land(d); else if (e === 'push') sfx.push();
      else if (e === 'bail') { sfx.bail(); ui.popup(d, true); } else if (e === 'splash') sfx.splash();
    },
  });
  // Passants (Recast/Detour), chargés après le démarrage
  let crowd = null;
  setTimeout(() => import('./crowd.js').then((m) => m.startCrowd(scene, world, q, () => player)).then((c) => { crowd = c; window.__crowd = c; }).catch((e) => console.warn('passants indisponibles', e)), 400);
  const sp = M.spawns.find((s) => s.name.startsWith('Les 4 marches')) || M.spawns[0]; player.spawn(sp.p, sp.h);
  ui.spawns((s) => { player.spawn(s.p, s.h); camYaw = s.h; resume(); });

  // Caméra de suivi basse
  let camYaw = player.heading; const camPos = new THREE.Vector3(); let first = true; let fov = 70;
  const tmp = new THREE.Vector3();
  function updateCamera(dt) {
    let target = player.heading;
    if (player.state === 'ground' && player.speed > 1) target = Math.atan2(player.vel.x, player.vel.z);
    if (player.state === 'air') target = camYaw;
    let d = Math.atan2(Math.sin(target - camYaw), Math.cos(target - camYaw));
    camYaw += d * Math.min(1, dt * (player.state === 'grind' ? 5 : 3.2));
    const look = player.pos.clone().add(new THREE.Vector3(0, 1.0, 0));
    const back = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    const want = look.clone().addScaledVector(back, 4.2).add(new THREE.Vector3(0, 0.9, 0));
    const dist = world.cameraBlock(look, want); if (dist < 4.2) want.copy(look).addScaledVector(want.clone().sub(look).normalize(), Math.max(0.6, dist - 0.3));
    if (first) { camPos.copy(want); first = false; } else camPos.lerp(want, Math.min(1, dt * 9));
    camera.position.copy(camPos);
    camera.lookAt(tmp.copy(look).addScaledVector(back, -1.6));
    const tf = 68 + Math.min(14, player.speed * 0.8); fov += (tf - fov) * Math.min(1, dt * 3);
    camera.fov = fov; camera.updateProjectionMatrix();
    // ombres centrées sur le joueur
    dl.position.copy(player.pos).addScaledVector(sun, 150); dl.target.position.copy(player.pos);
    // caméra libre (mode photo / comparaison avec les photos d'époque)
    const fc = window.__game && window.__game.freeCam;
    if (fc) {
      camera.position.set(fc.x, fc.y, fc.z); camera.rotation.set(fc.pitch, fc.yaw, 0, 'YXZ'); camera.fov = fc.fov; camera.updateProjectionMatrix();
      const f = new THREE.Vector3(-Math.sin(fc.yaw), 0, -Math.cos(fc.yaw)).multiplyScalar(30).add(camera.position);
      dl.position.copy(f).addScaledVector(sun, 150); dl.target.position.copy(f);
    }
  }

  // Boucle
  let paused = false, last = performance.now(), acc = 0, time = 0;
  const resume = () => { paused = false; $('pause').hidden = true; last = performance.now(); };
  const pause = () => { paused = true; $('pause').hidden = false; };
  ui.onPause(pause, resume);
  addEventListener('keydown', (e) => { if (e.code === 'Escape' || e.code === 'KeyP') paused ? resume() : pause(); });
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);
    if (composer) composer.setSize(innerWidth, innerHeight);
  });
  $('start').hidden = true; $('hud').hidden = false;
  if (q.mobile || matchMedia('(pointer: coarse)').matches) $('touch').hidden = false;

  let fpsAcc = 0, fpsN = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const tn = performance.now(); let dt = Math.max(0, Math.min(0.05, (tn - last) / 1000)); last = tn;
    if (paused) return;
    time += dt; acc += dt;
    const inp = input.frame();
    const STEP = 1 / 120; let first = true;
    while (acc >= STEP) { player.update(STEP, first ? inp : { ...inp, pop: null, respawn: false }, time); first = false; acc -= STEP; }
    updateCamera(dt);
    if (crowd) crowd.update(dt);
    if (water.material.uniforms) water.material.uniforms.time.value += dt * 0.5; else water.material.normalMap.offset.set(time * 0.01, time * 0.006);
    const nearSea = Math.max(0, Math.min(1, 1 - (player.pos.z - 0) / 60));
    sfx.update(time, player.speed, player.surface, player.state, nearSea);
    ui.frame(player);
    if (composer) composer.render(dt); else renderer.render(scene, camera);
    fpsAcc += dt; fpsN++; if (fpsAcc > 1) { ui.fps(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
  }
  requestAnimationFrame(frame);
  window.__game = { player, camera, scene, renderer };
}

// ---------- Interface ----------
function makeUI(world) {
  const comboEl = $('combo'), pop = $('popup'), zone = $('zone'), spd = $('speed');
  // mini-carte
  const mm = $('minimap'), ctx = mm.getContext('2d');
  const X0 = -175, X1 = 720, Z0 = -110, Z1 = 70;
  const W = mm.width, H = mm.height; const sx = W / (X1 - X0), sz = H / (Z1 - Z0);
  const px = (x) => (x - X0) * sx, pz = (z) => (Z1 - z) * sz;
  const base = document.createElement('canvas'); base.width = W; base.height = H; const b = base.getContext('2d');
  b.fillStyle = '#1f6f86'; b.fillRect(0, 0, W, H);
  b.fillStyle = '#e8d3a2';
  for (let x = X0; x < X1; x += 2) for (let z = Z0; z < 8; z += 2) { const t = world.terrainH(x, z); if (t.sand && t.y > M.WATER) b.fillRect(px(x), pz(z), 2 * sx + 0.5, 2 * sz + 0.5); }
  for (const [x0, x1, z0, z1, , m] of M.slabs) { b.fillStyle = m === 'asphalt' ? '#4a4d52' : m === 'wood' ? '#a77b52' : m === 'esplanade' ? '#f4f1ea' : '#d8cfc3'; b.fillRect(px(x0), pz(z1), (x1 - x0) * sx, (z1 - z0) * sz); }
  b.fillStyle = '#9aa8b2'; b.beginPath(); M.GRIMALDI.forEach(([x, z], i) => (i ? b.lineTo(px(x), pz(z)) : b.moveTo(px(x), pz(z)))); b.closePath(); b.fill();
  b.fillStyle = '#f4f2ec'; b.fillRect(px(600), pz(40), 90 * sx, 38 * sz);
  b.fillStyle = '#6e9a4f'; b.fillRect(px(-153), pz(20), 42 * sx, 20 * sz);
  for (const r of M.restaurants) { b.fillStyle = r.color; b.fillRect(px(r.x0), pz(8), (r.x1 - r.x0) * sx, 13 * sz); }
  let fpsShown = false;
  const api = {
    combo(c) {
      if (!c) { comboEl.hidden = true; return; }
      comboEl.hidden = false;
      comboEl.querySelector('.list').textContent = c.list.map((t) => t.n + (t.k > 1 ? ' ×' + t.k : '')).join(' + ');
      comboEl.querySelector('.pts').textContent = Math.round(c.pts).toLocaleString('fr-FR') + ' × ' + Math.max(1, c.mult);
    },
    popup(t, bad) { pop.textContent = t; pop.className = bad ? 'show bad' : 'show'; clearTimeout(api._pt); api._pt = setTimeout(() => (pop.className = ''), 1400); },
    score(n) { $('score').textContent = Math.round(n).toLocaleString('fr-FR'); },
    frame(p) {
      zone.textContent = M.zoneName(p.pos.x, p.pos.y, p.pos.z);
      spd.textContent = Math.round(p.speed * 3.6) + ' km/h';
      ctx.drawImage(base, 0, 0);
      ctx.save(); ctx.translate(px(p.pos.x), pz(p.pos.z)); ctx.rotate(Math.PI - p.heading);
      ctx.fillStyle = '#ff4f2e'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(5, 5); ctx.lineTo(-5, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    },
    fps(f) { if (location.hash === '#fps' || fpsShown) { fpsShown = true; $('fps').hidden = false; $('fps').textContent = Math.round(f) + ' ips'; } },
    joy(on, x, y, dx, dy) {
      const j = $('joy');
      if (!on) { j.hidden = true; return; }
      j.hidden = false; j.style.left = x + 'px'; j.style.top = y + 'px';
      j.firstElementChild.style.transform = `translate(${dx * 40}px, ${dy * 40}px)`;
    },
    spawns(go) {
      const list = $('spawns');
      list.innerHTML = '';
      for (const s of M.spawns) { const bt = document.createElement('button'); bt.textContent = s.name; bt.addEventListener('click', () => go(s)); list.appendChild(bt); }
    },
    onPause(pause, resume) {
      $('btn-pause').addEventListener('click', pause); $('resume').addEventListener('click', resume);
      $('quality').addEventListener('click', () => { try { localStorage.setItem('larvotto-quality', localStorage.getItem('larvotto-quality') === 'pc' ? 'phone' : 'pc'); } catch {} location.reload(); });
      $('btn-respawn').addEventListener('click', () => window.__game && window.__game.player.spawn(window.__game.player.safe.p.toArray(), window.__game.player.safe.h));
    },
  };
  const mb = $('btn-manual');
  const setM = (v) => (e) => { e.preventDefault(); window.__input && window.__input.setManualButton(v); };
  mb.addEventListener('pointerdown', setM(true)); mb.addEventListener('pointerup', setM(false)); mb.addEventListener('pointercancel', setM(false));
  return api;
}
