/**
 * Camada de enriquecimento visual da Hero 3D (não altera os modelos).
 * Tudo é desenhado em tempo real e acompanha a cor do módulo em cena:
 *  1. poeira de luz: partículas que sobem devagar e cintilam;
 *  2. chão de luz: halo elíptico, anéis que se expandem e grade técnica sob a cena;
 *  3. órbitas de dados: duas órbitas inclinadas com cometas de luz;
 *  4. feixes de conexão: pulsos que partem do centro para pontos ao redor;
 *  5. moldura técnica: cantoneiras e régua girando devagar (referência ao estilo da seção 2);
 *  6. bordas do vidro mais vivas, reforçadas durante o giro do hover.
 */

export const MODULE_COLORS = {
  organizer: '#33d68f',
  collect: '#9fb6cc',
  hyper_personalization: '#6f6bff',
  engagement: '#ff4d6a',
  advisor: '#2fb6f0',
  concierge: '#ff8a3d',
};

export function createFx(THREE, { scene, stage, reduced = false }) {
  const root = new THREE.Group(); root.name = 'fx_root'; scene.add(root);
  const spin = new THREE.Group(); stage.add(spin); // gira junto com o hover
  const disposables = [];
  const track = (...items) => { disposables.push(...items); return items[0]; };
  const color = new THREE.Color('#2fb6f0'), tmp = new THREE.Color();
  const uColor = { value: color };
  const uTime = { value: 0 };
  const uBoost = { value: 0 };

  // ---------- 1. poeira de luz ----------
  const COUNT = 260;
  const pos = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT), size = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const r = 2.6 + Math.random() * 3.8, a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = -4.2 + Math.random() * 8.6; pos[i * 3 + 2] = Math.sin(a) * r * .8;
    seed[i] = Math.random(); size[i] = .35 + Math.random() * .9;
  }
  const pg = track(new THREE.BufferGeometry());
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pg.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  pg.setAttribute('size', new THREE.BufferAttribute(size, 1));
  const pm = track(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: { uTime, uColor, uPixel: { value: 1 } },
    vertexShader: `
      attribute float seed; attribute float size; uniform float uTime; uniform float uPixel; varying float vA; varying float vMix;
      void main() {
        vec3 p = position;
        float t = uTime * (0.08 + seed * 0.12);
        p.y = mod(p.y + 4.2 + t * 2.0, 8.6) - 4.2;
        p.x += sin(uTime * 0.4 + seed * 31.0) * 0.18; p.z += cos(uTime * 0.3 + seed * 17.0) * 0.18;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float edge = smoothstep(-4.2, -3.2, p.y) * (1.0 - smoothstep(3.2, 4.4, p.y));
        vA = edge * (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (1.2 + seed * 2.5) + seed * 40.0)));
        vMix = seed;
        gl_PointSize = size * 9.0 * uPixel;
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vA; varying float vMix;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d); a *= a;
        vec3 c = mix(uColor, vec3(0.85, 0.95, 1.0), vMix * 0.6);
        gl_FragColor = vec4(c, a * vA * 0.9);
      }`,
  }));
  const dust = new THREE.Points(pg, pm); dust.frustumCulled = false; dust.renderOrder = 1; root.add(dust);

  // ---------- 2. chão de luz ----------
  const FLOOR_Y = -3.55;
  const floorMat = track(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide,
    uniforms: { uTime, uColor, uBoost },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; uniform float uBoost; varying vec2 vUv;
      float ring(float r, float c, float w){ return smoothstep(w, 0.0, abs(r - c)); }
      void main() {
        vec2 p = vUv * 2.0 - 1.0; float r = length(p);
        float halo = exp(-r * r * 5.0) * 0.55;
        float rings = 0.0;
        for (int i = 0; i < 3; i++) {
          float ph = fract(uTime * 0.12 + float(i) / 3.0);
          rings += ring(r, ph * 0.95, 0.012) * (1.0 - ph) * 0.55;
        }
        vec2 g = abs(fract(p * 9.0) - 0.5);
        float grid = (smoothstep(0.035, 0.0, g.x) + smoothstep(0.035, 0.0, g.y)) * 0.10 * smoothstep(0.95, 0.2, r);
        float ticks = 0.0;
        float ang = atan(p.y, p.x);
        ticks = smoothstep(0.02, 0.0, abs(r - 0.9)) * step(0.5, fract(ang * 18.0 / 6.2831 + uTime * 0.02)) * 0.35;
        float a = (halo + rings + grid + ticks) * smoothstep(1.0, 0.8, r) * (0.85 + uBoost * 0.4);
        gl_FragColor = vec4(uColor * 1.15 + 0.08, a);
      }`,
  }));
  const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(9.5, 9.5)), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR_Y; floor.renderOrder = 0; spin.add(floor);

  // ---------- 3. órbitas de dados ----------
  const orbits = [];
  for (const [rx, rz, tilt, speed, phase] of [[4.4, 2.9, .28, .16, 0], [5.0, 3.3, -.22, -.11, .5]]) {
    const curve = new THREE.EllipseCurve(0, 0, rx, rz, 0, Math.PI * 2);
    const pts = curve.getPoints(180).map(v => new THREE.Vector3(v.x, 0, v.y));
    const g = track(new THREE.BufferGeometry().setFromPoints(pts));
    const m = track(new THREE.LineDashedMaterial({ color, transparent: true, opacity: .22, dashSize: .12, gapSize: .1, depthWrite: false, toneMapped: false }));
    const line = new THREE.Line(g, m); line.computeLineDistances();
    const holder = new THREE.Group(); holder.rotation.x = tilt; holder.rotation.z = tilt * .6; holder.add(line); spin.add(holder);
    // cometa: cabeça + rastro de pontos
    const TRAIL = 26, tp = new Float32Array(TRAIL * 3), ta = new Float32Array(TRAIL);
    for (let i = 0; i < TRAIL; i++) ta[i] = 1 - i / TRAIL;
    const cg = track(new THREE.BufferGeometry());
    cg.setAttribute('position', new THREE.BufferAttribute(tp, 3)); cg.setAttribute('alpha', new THREE.BufferAttribute(ta, 1));
    const cm = track(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      uniforms: { uColor, uPixel: { value: 1 } },
      vertexShader: `attribute float alpha; uniform float uPixel; varying float vA; void main(){ vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_PointSize = (2.0 + 12.0*alpha*alpha) * uPixel; }`,
      fragmentShader: `uniform vec3 uColor; varying float vA; void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); gl_FragColor = vec4(mix(uColor, vec3(1.0), vA*0.6), a*vA); }`,
    }));
    const comet = new THREE.Points(cg, cm); comet.frustumCulled = false; comet.renderOrder = 6; holder.add(comet);
    orbits.push({ curve, m, cg, cm, tp, TRAIL, speed, phase });
  }

  // ---------- 4. feixes de conexão (centro -> pontos ao redor) ----------
  const beams = [];
  const BEAMS = 7;
  for (let i = 0; i < BEAMS; i++) {
    const a = (i / BEAMS) * Math.PI * 2 + .3, r = 3.4 + (i % 3) * .55, y = -2.4 + (i % 4) * 1.5;
    const end = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r * .75);
    const mid = end.clone().multiplyScalar(.5); mid.y += 1.1;
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, -.2, 0), mid, end);
    const g = track(new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)));
    const m = track(new THREE.LineBasicMaterial({ color, transparent: true, opacity: .0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    const line = new THREE.Line(g, m); line.renderOrder = 3; spin.add(line);
    const dotM = track(new THREE.SpriteMaterial({ map: glowTexture(THREE, track), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    const dot = new THREE.Sprite(dotM); dot.scale.setScalar(.32); dot.renderOrder = 7; spin.add(dot);
    const nodeM = track(new THREE.SpriteMaterial({ map: glowTexture(THREE, track), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    const node = new THREE.Sprite(nodeM); node.position.copy(end); node.scale.setScalar(.22); node.renderOrder = 7; spin.add(node);
    beams.push({ curve, m, dot, dotM, node, nodeM, offset: i / BEAMS, speed: .32 + (i % 3) * .07 });
  }

  // ---------- 5. moldura técnica ----------
  const frame = new THREE.Group(); root.add(frame);
  const frameMats = [];
  const bracket = (x, y, sx, sy) => {
    const L = .55;
    const g = track(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x + sx * L, y, 0), new THREE.Vector3(x, y, 0), new THREE.Vector3(x, y + sy * L, 0)]));
    const m = track(new THREE.LineBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: .32, depthWrite: false, toneMapped: false }));
    frameMats.push(m); frame.add(new THREE.Line(g, m));
  };
  const W = 4.9, H = 4.05;
  bracket(-W, H, 1, -1); bracket(W, H, -1, -1); bracket(-W, -H, 1, 1); bracket(W, -H, -1, 1);
  // régua circular girando
  const ticks = [];
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2, r0 = 3.92, r1 = i % 10 === 0 ? 4.1 : 4.0;
    ticks.push(new THREE.Vector3(Math.cos(a) * r0, Math.sin(a) * r0, 0), new THREE.Vector3(Math.cos(a) * r1, Math.sin(a) * r1, 0));
  }
  const rulerM = track(new THREE.LineBasicMaterial({ color, transparent: true, opacity: .16, depthWrite: false, toneMapped: false }));
  const ruler = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(ticks)), rulerM);
  ruler.position.z = -6; frame.add(ruler);

  // ---------- atualização por quadro ----------
  const point = new THREE.Vector3();
  function update(dt, { entries = [], weights = [], angle = 0, hoverRotation = -Math.PI / 4, pixelRatio = 1, cameraQuaternion }) {
    uTime.value += reduced ? 0 : dt;
    const t = uTime.value;
    // cor = média das cores dos módulos visíveis, pela opacidade de cada um
    let total = 0; tmp.setRGB(0, 0, 0);
    entries.forEach((e, i) => {
      const w = weights[i] || 0; if (w <= 0) return;
      const c = new THREE.Color(MODULE_COLORS[e.asset] || '#2fb6f0');
      tmp.r += c.r * w; tmp.g += c.g * w; tmp.b += c.b * w; total += w;
    });
    if (total > 0) { tmp.multiplyScalar(1 / total); color.lerp(tmp, Math.min(1, dt * 6 || 1)); }
    const turn = Math.min(1, Math.abs(angle / (hoverRotation || 1)));
    uBoost.value = turn;
    pm.uniforms.uPixel.value = pixelRatio;
    if (cameraQuaternion) frame.quaternion.copy(cameraQuaternion);
    ruler.rotation.z = t * .04;
    for (const m of frameMats) m.opacity = .24 + .2 * turn;
    rulerM.color.copy(color); rulerM.opacity = .14 + .14 * turn;

    for (const o of orbits) {
      o.m.color.copy(color); o.m.opacity = .18 + .2 * turn;
      o.cm.uniforms.uPixel.value = pixelRatio;
      for (let i = 0; i < o.TRAIL; i++) {
        const u = ((t * o.speed + o.phase - i * .0045) % 1 + 1) % 1;
        const v = o.curve.getPoint(u); o.tp.set([v.x, 0, v.y], i * 3);
      }
      o.cg.attributes.position.needsUpdate = true;
    }

    for (const b of beams) {
      const u = ((t * b.speed + b.offset) % 1);
      b.curve.getPoint(Math.min(1, u * 1.25), point); b.dot.position.copy(point);
      const life = Math.sin(Math.PI * Math.min(1, u * 1.25));
      b.dotM.color.copy(color); b.dotM.opacity = .95 * life;
      b.m.color.copy(color); b.m.opacity = .07 + .16 * life + .1 * turn;
      const arrive = u * 1.25 > .92 ? 1 - (u * 1.25 - .92) / .33 : 0;
      b.nodeM.color.copy(color); b.nodeM.opacity = .35 + .65 * Math.max(0, Math.min(1, arrive));
      b.node.scale.setScalar(.18 + .22 * Math.max(0, Math.min(1, arrive)));
    }

    // bordas do vidro dos modelos: pulso suave e reforço durante o giro
    const pulse = .5 + .5 * Math.sin(t * 2.2);
    entries.forEach((e, i) => {
      const w = weights[i] || 0; if (w <= 0) return;
      for (const m of e.materials) {
        if (!m.isLineBasicMaterial) continue;
        m.opacity = Math.min(1, m.opacity * (1.15 + .25 * pulse + .55 * turn));
      }
    });
  }

  function dispose() {
    scene.remove(root); stage.remove(spin);
    for (const d of disposables) d.dispose?.();
  }
  return { update, dispose };
}

/** Textura radial suave para pontos de luz (criada uma vez). */
let cachedGlow = null;
function glowTexture(THREE, track) {
  if (cachedGlow && cachedGlow.image) return cachedGlow;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(.25, 'rgba(255,255,255,.65)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  cachedGlow = new THREE.CanvasTexture(c); cachedGlow.colorSpace = THREE.SRGBColorSpace;
  return cachedGlow;
}
