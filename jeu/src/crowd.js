// Passants du Larvotto : navigation par Recast/Detour (recastnavigation, MIT, port WebAssembly recast-navigation-js).
// Le navmesh est calculé au lancement à partir des collisions du décor et du sable des anses,
// puis une foule Detour fait marcher des promeneurs entre des points au hasard en s'évitant
// (et en évitant le skateur). Chargé à part (import dynamique) pour ne pas ralentir le démarrage.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as M from './mapdata.js';

const SHIRTS = [0xf4f1ea, 0x1f3b63, 0xd9692a, 0x8fb7d9, 0xe7c35a, 0x2c2c2c, 0xc0392b, 0x6f8a4a, 0xf2b8c6, 0x3e6e8f];
const PANTS = [0x2a3b55, 0xd8cdb8, 0x1c1c1c, 0x5d6a74, 0xe9e4d8, 0x7a5a48];
const SKIN = [0xf1c8a5, 0xe0ac86, 0xc68a62, 0x9a6544, 0x6b4630, 0xf5d5b8];
// Zones où l'on fait apparaître du monde : [x0, x1, z0, z1, y]
const ZONES = [
  [115, 570, 9, 25, M.Y_LOW],        // esplanade
  [-160, 590, 33, 39.5, M.Y_UP],     // promenade haute
  [-160, 770, 55, 60.5, M.Y_UP],     // trottoir des immeubles
  [140, 560, -22, 4, M.Y_BEACH],     // plage
  [600, 690, -6, 1, M.Y_BEACH],      // terrasse du Méridien
];

export async function startCrowd(scene, world, q, getPlayer) {
  const t0 = performance.now();
  const [{ init, Crowd, NavMeshQuery }, { generateSoloNavMesh }] = await Promise.all([import('@recast-navigation/core'), import('@recast-navigation/generators')]);
  await init();
  const tInit = performance.now();
  const { positions, indices } = world.navGeometry();
  const cfg = { cs: q.mobile ? 0.45 : 0.35, ch: 0.15, walkableSlopeAngle: 38, walkableHeight: 10, walkableClimb: 3, walkableRadius: 2, maxEdgeLen: 24, maxSimplificationError: 1.3, minRegionArea: 40, mergeRegionArea: 200, maxVertsPerPoly: 6, detailSampleDist: 6, detailSampleMaxError: 1 };
  const res = generateSoloNavMesh(positions, indices, cfg);
  if (!res.success) { console.warn('navmesh', res.error); return null; }
  const navMesh = res.navMesh, query = new NavMeshQuery(navMesh);
  const N = q.mobile ? 36 : 110;
  const crowd = new Crowd(navMesh, { maxAgents: N + 1, maxAgentRadius: 1.2 });
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const agents = [];
  const zoneW = ZONES.map((z) => (z[1] - z[0]) * (z[3] - z[2]));
  const sumW = zoneW.reduce((s, v) => s + v, 0);
  for (let i = 0; i < N; i++) {
    let r = Math.random() * sumW, zi = 0; while (r > zoneW[zi]) r -= zoneW[zi++];
    const [x0, x1, z0, z1, y] = ZONES[zi];
    const c = query.findClosestPoint({ x: rnd(x0, x1), y, z: rnd(z0, z1) }, { halfExtents: { x: 3, y: 2, z: 3 } });
    if (!c.success) continue;
    const speed = rnd(1.0, 1.55);
    const ag = crowd.addAgent(c.point, { radius: 0.38, height: 1.75, maxAcceleration: 6, maxSpeed: speed, collisionQueryRange: 3, pathOptimizationRange: 10, separationWeight: 1.5 });
    agents.push({ ag, speed, wait: rnd(0, 6), phase: rnd(0, 6.28), scale: rnd(0.92, 1.08), heading: rnd(0, 6.28), x: c.point.x, y: c.point.y, z: c.point.z });
  }
  // le skateur : un agent « fantôme » que les autres contournent
  const pl = getPlayer();
  const ghost = crowd.addAgent(pl.pos, { radius: 1.1, height: 1.8, maxAcceleration: 100, maxSpeed: 0.01, separationWeight: 0 });

  // Silhouettes (instanciées : 4 appels de rendu pour toute la foule)
  const n = agents.length;
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.85 });
  const torso = mergeGeometries([
    new THREE.CylinderGeometry(0.2, 0.17, 0.62, 8).translate(0, 1.18, 0),          // tronc
    new THREE.CylinderGeometry(0.06, 0.05, 0.6, 5).translate(-0.25, 1.15, 0).rotateZ(0.0), // bras
    new THREE.CylinderGeometry(0.06, 0.05, 0.6, 5).translate(0.25, 1.15, 0),
  ]);
  const head = new THREE.SphereGeometry(0.12, 10, 8).translate(0, 1.64, 0);
  const leg = new THREE.CylinderGeometry(0.075, 0.06, 0.86, 6).translate(0, -0.43, 0);
  const mk = (g) => { const m = new THREE.InstancedMesh(g, mat, n); m.castShadow = true; m.frustumCulled = false; scene.add(m); return m; };
  const mT = mk(torso), mH = mk(head), mL = mk(leg), mR = mk(leg);
  const col = new THREE.Color();
  agents.forEach((a, i) => {
    mT.setColorAt(i, col.setHex(pick(SHIRTS))); mH.setColorAt(i, col.setHex(pick(SKIN)));
    const p = pick(PANTS); mL.setColorAt(i, col.setHex(p)); mR.setColorAt(i, col.setHex(p));
  });
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s4 = new THREE.Vector3(), p4 = new THREE.Vector3(), e = new THREE.Euler();
  const legM = new THREE.Matrix4();
  let t = 0;
  console.log(`passants : ${n}, wasm ${Math.round(tInit - t0)} ms, navmesh ${Math.round(performance.now() - tInit)} ms`);

  function update(dt) {
    t += dt;
    const P = getPlayer();
    ghost.teleport(P.pos);
    for (const a of agents) {
      const v = a.ag.velocity(), sp = Math.hypot(v.x, v.z);
      if (a.wait > 0) { a.wait -= dt; if (a.wait <= 0) { const r = query.findRandomPointAroundCircle(a.ag.position(), 70); if (r.success) a.ag.requestMoveTarget(r.randomPoint); } }
      else if (sp < 0.05) { const tg = a.ag.target(); const p = a.ag.position(); if (Math.hypot(tg.x - p.x, tg.z - p.z) < 1.5) a.wait = rnd(0.5, 8); }
    }
    crowd.update(Math.min(dt, 0.05));
    agents.forEach((a, i) => {
      const p = a.ag.position(), v = a.ag.velocity(), sp = Math.hypot(v.x, v.z);
      if (sp > 0.15) { const h = Math.atan2(v.x, v.z); let d = h - a.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); a.heading += d * Math.min(1, dt * 6); }
      a.phase += dt * sp * 5.2;
      const sw = Math.sin(a.phase) * Math.min(1, sp / 1.2) * 0.5, bob = Math.abs(Math.cos(a.phase)) * 0.04 * Math.min(1, sp);
      q4.setFromEuler(e.set(0, a.heading, 0)); s4.setScalar(a.scale);
      p4.set(p.x, p.y + bob, p.z); m4.compose(p4, q4, s4); mT.setMatrixAt(i, m4); mH.setMatrixAt(i, m4);
      for (const [mesh, side, sgn] of [[mL, -0.1, 1], [mR, 0.1, -1]]) {
        legM.makeRotationX(sw * sgn); legM.setPosition(side, 0.86, 0);
        mesh.setMatrixAt(i, m4.clone().multiply(legM));
      }
    });
    for (const m of [mT, mH, mL, mR]) m.instanceMatrix.needsUpdate = true;
  }
  return { update, count: n, navMesh };
}
