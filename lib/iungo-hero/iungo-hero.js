import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MODULES, sampleCycle, ease, clamp01, advancePlayback, targetStopTime } from './timeline.js';
import { createFx } from './fx.js';

/** Transparent, isolated 3D hero. Returns an idempotent dispose function with optional playback controls. */
export function mountIungoHero(container, {
  assetBaseUrl = './models/', decoderPath = './draco/', duration = 10,
  autoplay = true, hoverRotation = -Math.PI / 4, fallbackUrl = './fallback.webp',
} = {}) {
  if (!(container instanceof HTMLElement)) throw new TypeError('A container element is required');
  if (!Number.isFinite(duration) || duration < 6) throw new RangeError('duration must be at least 6 seconds');
  const base = new URL(assetBaseUrl.endsWith('/') ? assetBaseUrl : assetBaseUrl + '/', document.baseURI);
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  let disposed = false, failed = false, ready = false, paused = !autoplay, inView = false, sized = false;
  let waitingForClick = false, shineElapsed = null;
  const shineDuration = .72;
  const arrivalShine = { progress: {value: 0}, strength: {value: 0}, center: {value: new THREE.Vector3()} };
  let raf = 0, last = 0, seconds = 0, angle = 0, hovered = false, renders = 0, phase = -1;
  let renderer, environment;
  const abort = new AbortController(), entries = [];
  const geometries = new Set(), materials = new Set(), textures = new Set();
  const emit = (name, detail) => container.dispatchEvent(new CustomEvent(name, { detail }));
  let resolveReady;
  const readyPromise = new Promise(resolve => { resolveReady = resolve; });
  const fallback = document.createElement('img');
  fallback.alt = 'Ilustração da plataforma iungo'; fallback.src = fallbackUrl;
  Object.assign(fallback.style, { width: '100%', height: '100%', objectFit: 'contain', display: 'block' });
  container.appendChild(fallback);
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  } catch (error) {
    emit('iungo-hero-error', error); resolveReady({ ok: false, error });
    const dispose = () => { fallback.remove(); }; dispose.ready = readyPromise;
    dispose.pause = () => {}; dispose.seek = () => {}; dispose.getState = () => ({ ready: false, failed: true });
    return dispose;
  }
  renderer.setClearColor(0x000000, 0); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
  const canvas = renderer.domElement;
  // Horizontal overscan preserves apparent size while letting rotating cards cross the column boundary.
  const overscan = 1.4;
  Object.assign(canvas.style, { width: `${overscan * 100}%`, height: '100%', left: `${-(overscan - 1) * 50}%`, display: 'none', touchAction: 'pan-y' });
  canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Os módulos iungo organizam produtos, conhecem clientes, personalizam mensagens, conversam e confirmam vendas.');
  const sceneDescription = canvas.getAttribute('aria-label');
  container.appendChild(canvas);
  const scene = new THREE.Scene(), stage = new THREE.Group(); scene.add(stage);
  // Camada de enriquecimento (fx.js): poeira de luz, chão, órbitas, feixes e moldura técnica.
  const fx = createFx(THREE, { scene, stage, reduced: media.matches });
  let lastState = null;
  const camera = new THREE.OrthographicCamera(-4.2, 4.2, 4.2, -4.2, .1, 100);
  camera.position.set(0, 8.452, 18.126); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  scene.add(new THREE.HemisphereLight(0xd9efff, 0x10264f, .55));
  for (const [color, intensity, position] of [[0xe4f4ff, 2.0, [-5, 8, 8]], [0x87cfff, 2.5, [5, 4, -3]], [0xffffff, .4, [0, -3, 6]]]) {
    const light = new THREE.DirectionalLight(color, intensity); light.position.set(...position);
    if (position[0] < 0) {
      light.castShadow = true; light.shadow.mapSize.set(2048, 2048);
      Object.assign(light.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: .1, far: 40 });
      light.shadow.bias = -.00015; light.shadow.normalBias = .012;
    }
    scene.add(light);
  }
  const pixels = new Float32Array(128 * 64 * 4);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 128; x++) {
    const key = 2 * Math.exp(-((x - 26) ** 4 / 180000 + (y - 23) ** 4 / 18000));
    const rim = 1.6 * Math.exp(-((x - 92) ** 4 / 9000 + (y - 27) ** 4 / 70000));
    pixels.set([.06 + key + rim * .65, .07 + key + rim * .85, .10 + key + rim, 1], (y * 128 + x) * 4);
  }
  const env = new THREE.DataTexture(pixels, 128, 64, THREE.RGBAFormat, THREE.FloatType);
  env.mapping = THREE.EquirectangularReflectionMapping; env.needsUpdate = true;
  const pmrem = new THREE.PMREMGenerator(renderer); environment = pmrem.fromEquirectangular(env);
  scene.environment = environment.texture; env.dispose(); pmrem.dispose();
  const decoder = new DRACOLoader().setDecoderPath(new URL(decoderPath, document.baseURI).href).setWorkerLimit(2);
  const loader = new GLTFLoader().setDRACOLoader(decoder);

  function trackTree(root, cloneMaterials = false) {
    const originalMaterials = new Set();
    root.traverse(o => {
      if (o.geometry) geometries.add(o.geometry);
      if (!o.material) return;
      o.material = [].concat(o.material).map(original => {
        originalMaterials.add(original);
        const m = cloneMaterials ? original.clone() : original;
        materials.add(m);
        for (const v of Object.values(m)) if (v?.isTexture) textures.add(v);
        if (cloneMaterials) {
          // Alpha glass reveals the host page without transmission-pass sorting artifacts.
          if ('transmission' in m) m.transmission = 0;
          m.transparent = true; m.depthWrite = true; m.userData.depthWrite = true; m.side = THREE.FrontSide;
          m.envMapIntensity = .38;
          if (m.isMeshPhysicalMaterial) { m.specularIntensity = .45; m.clearcoat = .18; }
          if (m.normalScale) m.normalScale.multiplyScalar(.6);
          const role = o.userData.material_role;
          // Keep lit faces saturated; Fresnel highlights reveal bevels and glass thickness.
          if (role === 'dark') { m.color.multiplyScalar(.65); m.opacity = .94; }
          if (role === 'glass') { m.opacity = .86; m.metalness = .22; }
          if (role === 'icon') { m.color.multiplyScalar(.8); m.metalness = .3; m.roughness = 1; }
          if (role === 'frost') { m.color.multiplyScalar(.75); m.opacity = .82; m.metalness = .28; }
          if (['dark', 'glass', 'icon', 'frost'].includes(role)) {
            o.geometry.computeBoundingBox();
            const bounds = o.geometry.boundingBox, span = bounds.getSize(new THREE.Vector3());
            const accent = m.name.startsWith('organizer') ? '#3eb685' : m.name.startsWith('collect') ? '#86a8c6' : m.name.startsWith('engagement') ? '#d94357' : m.name.startsWith('concierge') ? '#d96627' : m.name.startsWith('advisor') ? '#3fb8e8' : '#3d6fe0';
            m.userData.sweep = { value: -.4 };
            m.onBeforeCompile = shader => {
              shader.uniforms.heroSweep = m.userData.sweep;
              shader.uniforms.heroAccent = { value: new THREE.Color(accent) };
              shader.uniforms.heroMin = { value: bounds.min };
              shader.uniforms.heroSpan = { value: new THREE.Vector3(Math.max(span.x, .001), Math.max(span.y, .001), Math.max(span.z, .001)) };
              shader.vertexShader = 'varying vec3 heroLocal; uniform vec3 heroMin; uniform vec3 heroSpan;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nheroLocal = (position - heroMin) / heroSpan;');
              shader.fragmentShader = 'varying vec3 heroLocal; uniform float heroSweep; uniform vec3 heroAccent;\n' + shader.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
                float glassRim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 3.0);
                totalEmissiveRadiance += diffuseColor.rgb * glassRim * 0.85;
                float sheen = exp(-pow((heroLocal.x + heroLocal.z * .22 - heroSweep) * 9.0, 2.0));
                float topTint = pow(1.0 - clamp(heroLocal.z, 0.0, 1.0), 2.0);
                totalEmissiveRadiance += heroAccent * (0.025 + topTint * 0.06 + sheen * 0.10) * ${role === 'dark' || role === 'glass' ? '1.0' : '0.12'};`);
            };
            m.customProgramCacheKey = () => 'iungo-cinematic-rim-v2-' + role;
          }
          m.userData.baseOpacity = m.opacity;
          m.emissive.copy(m.color);
          m.userData.baseEmission = { dark: .008, glass: .03, icon: .12, frost: .06, metal: .02, edge: .65, hot: 1.2 }[role] ?? .02;
          m.emissiveIntensity = m.userData.baseEmission;
        }
        return m;
      });
      if (o.material.length === 1) o.material = o.material[0];
      if (cloneMaterials) {
        const role = o.userData.material_role;
        o.castShadow = role === 'icon' || role === 'metal'; o.receiveShadow = true;
        const body = /(?:_glass$|_body$|_panel$|_sidebar$|medallion|_layer$|_recess|_work_area$)/.test(o.name);
        o.renderOrder = role === 'dark' ? 0 : body ? 1 : role === 'edge' || role === 'metal' ? 2 : 3;
      }
    });
    if (cloneMaterials) originalMaterials.forEach(m => m.dispose());
  }
  function disposeTree(root) {
    const gs = new Set(), ms = new Set(), ts = new Set();
    root.traverse(o => { if (o.geometry) gs.add(o.geometry); for (const m of o.material ? [].concat(o.material) : []) { ms.add(m); for (const v of Object.values(m)) if (v?.isTexture) ts.add(v); } });
    gs.forEach(g => g.dispose()); ms.forEach(m => m.dispose()); ts.forEach(t => t.dispose());
  }
  function prepare(asset, gltf) {
    const root = gltf.scene, holder = new THREE.Group(); holder.name = asset + '_stage'; holder.add(root); stage.add(holder);
    trackTree(root, true);
    if (asset === 'engagement') root.getObjectByName('engagement__target_center')?.material.emissive.set('#ff526e');
    const outlined = [];
    root.traverse(o => { if (o.isMesh && ['icon', 'glass', 'frost'].includes(o.userData.material_role) && !/etch|line|title|subtitle|rule/.test(o.name)) outlined.push(o); });
    const edgeColor = new THREE.Color({ organizer: '#77e9ae', collect: '#a9d8ff', hyper_personalization: '#719eff', engagement: '#ff647d', advisor: '#6fd8ff', concierge: '#ffb04f' }[asset]);
    for (const o of outlined) {
      const geometry = new THREE.EdgesGeometry(o.geometry, 28);
      if (!geometry.attributes.position.count) { geometry.dispose(); continue; }
      geometries.add(geometry);
      const material = new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: .55, depthWrite: false, toneMapped: false });
      material.userData.baseOpacity = .55; material.userData.baseEmission = 0; materials.add(material);
      const edge = new THREE.LineSegments(geometry, material); edge.name = o.name + '_optical_edge'; edge.renderOrder = 4; o.add(edge);
    }
    root.updateMatrixWorld(true);
    // Equalize projected bounds, preserving every internal depth and original hierarchy.
    const box = new THREE.Box3();
    root.traverse(o => {
      if (!o.geometry) return; o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox; if (b.isEmpty()) return;
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z])
        box.expandByPoint(new THREE.Vector3(x, y, z).applyMatrix4(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse));
    });
    const center = box.getCenter(new THREE.Vector3()).applyMatrix4(camera.matrixWorld);
    root.position.sub(center);
    const size = box.getSize(new THREE.Vector3());
    if (![...center, ...size].every(Number.isFinite) || Math.max(size.x, size.y) <= 0) throw new Error(asset + ': invalid projected bounds');
    root.scale.setScalar(7.6 / Math.max(size.x, size.y)); root.position.multiplyScalar(root.scale.x);
    const nodes = new Map(), rest = new Map(), ms = new Set();
    root.traverse(o => { nodes.set(o.name, o); rest.set(o, { p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone() }); for (const m of o.material ? [].concat(o.material) : []) ms.add(m); });
    if (asset === 'engagement') {
      for (const m of ms) {
        if (!m.isMeshStandardMaterial) continue;
        const previousCompile = m.onBeforeCompile, previousKey = m.customProgramCacheKey();
        m.onBeforeCompile = shader => {
          previousCompile.call(m, shader);
          shader.uniforms.arrivalProgress = arrivalShine.progress;
          shader.uniforms.arrivalStrength = arrivalShine.strength;
          shader.uniforms.arrivalCenter = arrivalShine.center;
          shader.vertexShader = 'varying vec3 arrivalWorld;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\narrivalWorld = (modelMatrix * vec4(position, 1.0)).xyz;');
          shader.fragmentShader = 'varying vec3 arrivalWorld; uniform vec3 arrivalCenter; uniform float arrivalProgress; uniform float arrivalStrength;\n' + shader.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            float arrivalRadius = distance(arrivalWorld, arrivalCenter);
            float arrivalBand = exp(-pow((arrivalRadius - arrivalProgress * 8.5) / .75, 2.0));
            totalEmissiveRadiance += vec3(1.0, .48, .61) * arrivalStrength * (.24 + 1.65 * arrivalBand);`);
        };
        m.customProgramCacheKey = () => previousKey + '-arrival-shine-v1';
      }
    }
    holder.visible = false;
    return { asset, root, holder, nodes, rest, materials: ms, modified: new Set(), weight: 0 };
  }
  const node = (e, name) => e.nodes.get(e.asset + '__' + name);
  function reset(e) {
    for (const o of e.modified) { const r = e.rest.get(o); o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s); }
    e.modified.clear();
    for (const m of e.materials) m.emissiveIntensity = m.userData.baseEmission;
  }
  function move(e, name, x = 0, up = 0, front = 0) {
    const o = node(e, name); if (!o) return; e.modified.add(o); const r = e.rest.get(o);
    o.position.set(r.p.x + x, r.p.y + front, r.p.z - up);
  }
  function scale(e, name, value, axis) {
    const o = node(e, name); if (!o) return; e.modified.add(o); const r = e.rest.get(o);
    if (axis) o.scale[axis] = r.s[axis] * value; else o.scale.copy(r.s).multiplyScalar(value);
  }
  function glow(e, name, amount) {
    node(e, name)?.traverse(o => { for (const m of o.material ? [].concat(o.material) : []) m.emissiveIntensity = m.userData.baseEmission + amount; });
  }
  const ramp = (p, start, end) => ease((p - start) / (end - start));
  function animate(e, p) {
    reset(e); const wave = Math.sin(Math.PI * clamp01(p));
    if (e.asset === 'organizer') {
      for (let i = 1; i <= 4; i++) {
        const a = ramp(p, (i - 1) * .065, .34 + (i - 1) * .065);
        move(e, 'organizer_item_' + i, (i % 2 ? -.32 : .32) * (1 - a), .13 * (1 - a));
        scale(e, 'organizer_item_' + i, .86 + .14 * a);
        glow(e, 'organizer_item_' + i + '_glass', .38 * Math.sin(a * Math.PI));
      }
      for (let i = 1; i <= 5; i++) scale(e, 'organizer_chart_bar_' + i, .3 + .7 * ramp(p, .08 * i, .38 + .08 * i), 'z');
    } else if (e.asset === 'collect') {
      for (let i = 1; i <= 3; i++) { const a = Math.sin(Math.PI * clamp01((p - .09 * i) / .65)); scale(e, 'radar_ring_' + i, 1 + .045 * a); glow(e, 'radar_ring_' + i, .85 * a); }
      scale(e, 'profile_avatar', .94 + .06 * ramp(p, .12, .5)); glow(e, 'profile_avatar', .35 * wave);
      for (let i = 1; i <= 4; i++) scale(e, 'bar_' + i, .35 + .65 * ramp(p, i * .06, .4 + i * .06), 'z');
      for (let i = 1; i <= 3; i++) glow(e, 'trend_dot_' + i, .8 * Math.sin(Math.PI * clamp01((p - .12 * i) / .5)));
    } else if (e.asset === 'hyper_personalization') {
      for (let i = 1; i <= 3; i++) {
        const a = ramp(p, i * .09, .35 + i * .09); scale(e, 'personalized_item_icon_' + i, .6 + .4 * a); glow(e, 'personalized_item_icon_' + i, .5 * Math.sin(a * Math.PI));
        scale(e, 'personalized_item_title_' + i, .15 + .85 * a, 'x');
      }
      for (let i = 1; i <= 2; i++) { const a = ramp(p, .12 * i, .4 + .12 * i); move(e, 'chat_message_' + i, .2 * (1 - a)); scale(e, 'chat_message_' + i, .8 + .2 * a); }
      for (let i = 1; i <= 3; i++) scale(e, 'typing_dot_' + i, 1 + .2 * Math.sin(p * Math.PI * 4 - i));
    } else if (e.asset === 'engagement') {
      const arrival = ramp(p, .64, .73);
      glow(e, 'target_center', 4 * arrival);
      glow(e, 'target_bullseye_band', 1.8 * arrival);
      glow(e, 'target_outer_band', .8 * arrival);
      glow(e, 'target_bullseye_inner_edge', 2 * arrival);
      for (let i = 1; i <= 6; i++) glow(e, 'journey_node_' + i, Math.max(0, 1 - Math.abs(p - i * .115) * 7) * .8);
      for (const [name, offset] of [['channel_email', .08], ['channel_chat', .36]]) { const a = ramp(p, offset, offset + .25); scale(e, name, .2 + .8 * a); glow(e, name, .5 * Math.sin(a * Math.PI)); }
    } else if (e.asset === 'advisor') {
      const q = ramp(p, .04, .26), a = ramp(p, .4, .68);
      scale(e, 'question', .1 + .9 * q); move(e, 'question', .15 * (1 - q));
      scale(e, 'answer', .05 + .95 * a); move(e, 'answer', -.2 * (1 - a));
      for (let i = 1; i <= 3; i++) { const pulse = 1 + .22 * Math.sin(p * Math.PI * 8 - i); scale(e, 'typing_dot_' + i, pulse * (1 - .65 * a)); glow(e, 'typing_dot_' + i, Math.max(0, Math.sin(p * Math.PI * 8 - i)) * .45); }
      glow(e, 'agent_avatar', .25 * a); glow(e, 'answer_body', .25 * Math.sin(a * Math.PI));
    } else if (e.asset === 'concierge') {
      const a = ramp(p, .18, .48); scale(e, 'order_confirmation', .06 + .94 * a); move(e, 'order_confirmation', 0, -.18 * (1 - a));
      scale(e, 'order_check', .1 + .9 * ramp(p, .32, .55)); glow(e, 'order_check', .65 * wave);
      for (const [i, name] of ['upper', 'middle', 'right', 'lower'].entries()) glow(e, 'workflow_node_' + name, Math.max(0, 1 - Math.abs(p - .1 - i * .14) * 8) * .55);
      for (let i = 1; i <= 3; i++) move(e, 'cube_' + i, 0, 0, .025 * Math.sin(p * Math.PI * 2 - i));
    }
  }

  // Camera-facing radial light behind the artwork; the outer canvas remains transparent.
  const haloGeometry = new THREE.PlaneGeometry(10.5, 10.5); geometries.add(haloGeometry);
  const haloMaterial = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false,
    uniforms: { tint: { value: new THREE.Color('#2668c3') } },
    vertexShader: 'varying vec2 uvHalo; void main(){ uvHalo = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec2 uvHalo; uniform vec3 tint;
      void main(){ float r = length(uvHalo - .5); float alpha = .43 * exp(-r*r*15.0) * (1.0 - smoothstep(.25,.5,r));
        gl_FragColor = vec4(tint, alpha);
        #include <colorspace_fragment>
      }`,
  }); materials.add(haloMaterial);
  const backgroundHalo = new THREE.Mesh(haloGeometry, haloMaterial); backgroundHalo.quaternion.copy(camera.quaternion); backgroundHalo.renderOrder = -100; scene.add(backgroundHalo);

  // A longer tapered luminous ribbon follows the message and fades naturally at its tail.
  const effects = new THREE.Group(); effects.quaternion.copy(camera.quaternion); stage.add(effects);
  const glowCanvas = document.createElement('canvas'); glowCanvas.width = glowCanvas.height = 64;
  const ctx = glowCanvas.getContext('2d'), gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,1)'); gradient.addColorStop(.12, 'rgba(187,249,255,1)'); gradient.addColorStop(.3, 'rgba(68,211,255,.55)'); gradient.addColorStop(1, 'rgba(68,211,255,0)');
  ctx.fillStyle = gradient; ctx.fillRect(0, 0, 64, 64);
  const glowTexture = new THREE.CanvasTexture(glowCanvas); textures.add(glowTexture);
  const messageMat = new THREE.SpriteMaterial({ map: glowTexture, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }); materials.add(messageMat);
  const message = new THREE.Sprite(messageMat); message.scale.setScalar(.48); message.renderOrder = 20; effects.add(message);
  const anchor = [2.3, -2.2];
  const routes = [
    [anchor, [-.4, .9], [1.2, .3], anchor],
    [anchor, [.3, -.3], [-2, 1.8], anchor],
    [anchor, [-.4, .7], [1.4, 1.1], anchor],
    [anchor, [-1.9, 1.7], [.1, -.1], [2, 1.4], anchor],
    [anchor, [-1.6, 1.1], [1.3, 1.0], [.7, -.3], anchor],
    [anchor, [-1, .6], [.7, .3], [1.8, 1.5], anchor],
  ].map(points => new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 1)), false, 'centripetal'));
  const trailCount = 80, trailArray = new Float32Array(trailCount * 2 * 3);
  const trailUv = new Float32Array(trailCount * 2 * 2), trailIndices = [];
  for (let i = 0; i < trailCount; i++) {
    trailUv.set([i / (trailCount - 1), 0, i / (trailCount - 1), 1], i * 4);
    if (i < trailCount - 1) { const k = i * 2; trailIndices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const trailGeometry = new THREE.BufferGeometry();
  trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailArray, 3));
  trailGeometry.setAttribute('uv', new THREE.BufferAttribute(trailUv, 2)); trailGeometry.setIndex(trailIndices); geometries.add(trailGeometry);
  const trailMaterial = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { strength: { value: 1 } },
    vertexShader: 'varying vec2 uvTrail; void main(){ uvTrail = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec2 uvTrail; uniform float strength;
      void main(){ float edge = abs(uvTrail.y * 2.0 - 1.0); float soft = exp(-edge*edge*5.0); float core = exp(-edge*edge*60.0);
        float taper = pow(uvTrail.x, 1.35); vec3 color = mix(vec3(.12,.48,1.0),vec3(.76,.96,1.0),core);
        gl_FragColor = vec4(color, (soft * .44 + core * .55) * taper * strength);
        #include <colorspace_fragment>
      }`,
  }); materials.add(trailMaterial);
  const trail = new THREE.Mesh(trailGeometry, trailMaterial); trail.frustumCulled = false; trail.renderOrder = 19; effects.add(trail);
  const impactMaterial = new THREE.SpriteMaterial({ map: glowTexture, color: '#ff537a', transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); materials.add(impactMaterial);
  const impact = new THREE.Sprite(impactMaterial); impact.renderOrder = 18; impact.visible = false; effects.add(impact);
  const waveGeometry = new THREE.RingGeometry(.46, .48, 64); geometries.add(waveGeometry);
  const waveMaterial = new THREE.MeshBasicMaterial({ color: '#ff9ab5', transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }); materials.add(waveMaterial);
  const targetWave = new THREE.Mesh(waveGeometry, waveMaterial); targetWave.renderOrder = 18; targetWave.visible = false; effects.add(targetWave);
  const targetPoint = new THREE.Vector3(), trailPoint = new THREE.Vector3(), tangent = new THREE.Vector3();
  let targetHit = false, targetDistance = null;
  function updateMessage(state) {
    effects.visible = !media.matches;
    const isTarget = state.index === 3;
    const travelEnd = isTarget ? .64 : .85;
    const progress = ease(clamp01(state.progress / travelEnd));
    let curve = routes[state.index];
    if (isTarget) {
      const center = node(entries[3], 'target_center');
      stage.updateMatrixWorld(true);
      center.geometry.boundingBox.getCenter(targetPoint);
      targetPoint.y = center.geometry.boundingBox.max.y + .015;
      center.localToWorld(targetPoint); effects.worldToLocal(targetPoint);
      // The end is anchored to the actual mesh, including hover and crossfade transforms.
      curve.points[curve.points.length - 1].copy(targetPoint);
      curve.updateArcLengths();
    }
    message.position.copy(curve.getPoint(progress));
    const afterArrival = clamp01((state.progress - travelEnd) / (1 - travelEnd));
    const visibility = isTarget ? 1 - state.crossfade : state.index === 4 ? ramp(state.progress, 0, .12) : 1;
    messageMat.opacity = visibility;
    message.scale.setScalar(isTarget && afterArrival > 0 ? .56 : .44 + .08 * Math.sin(Math.PI * state.progress));
    // 34% of the path instead of the previous 9%; the tail catches up after arrival.
    const tailLength = .34 * (1 - ease(afterArrival));
    for (let i = 0; i < trailCount; i++) {
      const u = i / (trailCount - 1), t = Math.max(0, progress - tailLength * (1 - u));
      curve.getPoint(t, trailPoint); curve.getTangent(t, tangent);
      const length = Math.hypot(tangent.x, tangent.y) || 1;
      const width = .08 * (.2 + .8 * u);
      const nx = -tangent.y / length * width, ny = tangent.x / length * width;
      trailArray.set([trailPoint.x + nx, trailPoint.y + ny, trailPoint.z, trailPoint.x - nx, trailPoint.y - ny, trailPoint.z], i * 6);
    }
    trailGeometry.attributes.position.needsUpdate = true;
    trailMaterial.uniforms.strength.value = visibility * (1 - ease(afterArrival));
    targetHit = isTarget && state.progress >= .64;
    targetDistance = isTarget ? message.position.distanceTo(targetPoint) : null;
    impact.visible = targetWave.visible = targetHit;
    if (targetHit) {
      const activation = ramp(state.progress, .64, .73), burst = clamp01((state.progress - .64) / .25);
      impact.position.copy(targetPoint); impact.scale.setScalar(1.35 + .5 * activation); impactMaterial.opacity = .85 * activation * visibility;
      targetWave.position.copy(targetPoint); targetWave.scale.setScalar(.3 + 2.6 * ease(burst)); waveMaterial.opacity = .7 * Math.sin(Math.PI * burst) * visibility;
    }
  }
  function show(e, p, weight, incoming = false, crossfade = 0) {
    e.weight = weight; e.holder.visible = weight > .001;
    if (!e.holder.visible) return;
    animate(e, p);
    for (const m of e.materials) { m.opacity = m.userData.baseOpacity * weight; m.depthWrite = !!m.userData.depthWrite && weight > .999; if (m.userData.sweep) m.userData.sweep.value = p * 1.8 - .4; }
    const offset = incoming ? 1 - crossfade : crossfade;
    e.holder.position.x = (incoming ? .16 : -.16) * offset;
    e.holder.scale.setScalar(1 - .035 * offset);
  }
  function applyState() {
    if (!ready) return;
    const state = sampleCycle(media.matches ? 0 : seconds, duration); lastState = state;
    for (const e of entries) { e.holder.visible = false; e.weight = 0; }
    if (media.matches) { show(entries[0], .74, 1); effects.visible = false; stage.rotation.y = 0; }
    else {
      show(entries[state.index], state.progress, 1 - state.crossfade, false, state.crossfade);
      if (state.crossfade > 0) show(entries[state.next], 0, state.crossfade, true, state.crossfade);
      stage.rotation.y = angle; updateMessage(state);
      arrivalShine.center.value.copy(targetPoint); effects.localToWorld(arrivalShine.center.value);
    }
    const shineProgress = shineElapsed === null ? 0 : clamp01(shineElapsed / shineDuration);
    arrivalShine.progress.value = shineProgress;
    arrivalShine.strength.value = media.matches ? 0 : Math.sin(Math.PI * shineProgress);
    const red = entries.find(e => e.asset === 'engagement');
    for (const m of red?.materials || []) {
      if (m.isLineBasicMaterial) m.opacity = Math.min(1, m.userData.baseOpacity + .45 * arrivalShine.strength.value) * red.weight;
    }
    const nextPhase = state.crossfade >= .5 ? state.next : state.index;
    if (phase !== nextPhase) { phase = nextPhase; emit('iungo-hero-phase', { index: phase, module: MODULES[phase] }); }
  }
  function canRender() { return !disposed && !failed && inView && sized && !document.hidden; }
  // Com a camada de efeitos a cena tem movimento ambiente contínuo (inclusive parada no alvo).
  function shouldAnimate() { return ready && !media.matches; }
  function shouldAnimateOriginal() { return ready && !media.matches && !waitingForClick && (!paused || Math.abs(angle - (hovered && !coarse.matches ? hoverRotation : 0)) > .0001); }
  function wake() { if (canRender() && !raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (!canRender()) { last = 0; return; }
    const dt = last ? Math.min((now - last) / 1000, .06) : 0; last = now;
    if (ready && !media.matches && !waitingForClick) {
      if (!paused) {
        if (shineElapsed !== null) {
          shineElapsed += dt;
          if (shineElapsed >= shineDuration) { shineElapsed = null; paused = true; setWaiting(true); }
        } else {
          const next = advancePlayback(seconds, dt, duration); seconds = next.seconds;
          if (next.waitingForClick) shineElapsed = 0;
        }
      }
      const target = hovered && !coarse.matches ? hoverRotation : 0;
      if (!waitingForClick) angle = THREE.MathUtils.damp(angle, target, 5, dt);
      if (Math.abs(angle - target) < .0001) angle = target;
    }
    applyState();
    if (ready) fx.update(dt, { entries, weights: entries.map(e => e.weight), angle, hoverRotation, pixelRatio: renderer.getPixelRatio(), cameraQuaternion: camera.quaternion });
    renderer.render(scene, camera); renders++;
    if (shouldAnimate()) raf = requestAnimationFrame(frame); else last = 0;
  }
  function visibilityChanged() { if (!canRender() && raf) { cancelAnimationFrame(raf); raf = 0; } last = 0; wake(); }
  function resize() {
    const { width, height } = container.getBoundingClientRect(); sized = width > 0 && height > 0;
    if (!sized) { visibilityChanged(); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(width * overscan, height, false);
    const aspect = width / height;
    camera.left = -4.2 * Math.max(1, aspect) * overscan; camera.right = -camera.left; camera.top = 4.2 / Math.min(1, aspect); camera.bottom = -camera.top;
    camera.updateProjectionMatrix(); wake();
  }
  function setWaiting(value) {
    waitingForClick = value;
    canvas.style.cursor = value ? 'pointer' : 'default';
    canvas.setAttribute('role', value ? 'button' : 'img'); canvas.tabIndex = value ? 0 : -1;
    canvas.setAttribute('aria-label', value ? 'Alvo vermelho aceso. Clique ou pressione Enter para continuar a animação.' : sceneDescription);
    emit('iungo-hero-waiting', { waitingForClick: value });
  }
  function resumeFromTarget() {
    if (disposed || !waitingForClick || media.matches) return;
    paused = false; setWaiting(false); last = 0; wake();
  }
  function resumeKey(event) {
    if (waitingForClick && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); resumeFromTarget(); }
  }
  function enter(e) { if (e.pointerType === 'touch' || waitingForClick) return; hovered = true; wake(); }
  function leave() { hovered = false; if (!waitingForClick) wake(); }
  function reducedChanged() { last = 0; if (media.matches) { angle = 0; seconds = 0; shineElapsed = null; setWaiting(false); } wake(); }
  function contextLost(event) { event.preventDefault(); failed = true; cancelAnimationFrame(raf); raf = 0; canvas.style.display = 'none'; fallback.style.display = 'block'; emit('iungo-hero-error', new Error('WebGL context lost; fallback displayed.')); }
  const ro = new ResizeObserver(resize); ro.observe(container);
  const io = new IntersectionObserver(list => { inView = list[0].isIntersecting; visibilityChanged(); }); io.observe(container);
  canvas.addEventListener('click', resumeFromTarget); canvas.addEventListener('keydown', resumeKey);
  canvas.addEventListener('pointerenter', enter); canvas.addEventListener('pointerleave', leave); canvas.addEventListener('pointercancel', leave); canvas.addEventListener('webglcontextlost', contextLost);
  media.addEventListener('change', reducedChanged); document.addEventListener('visibilitychange', visibilityChanged); resize();
  async function load(asset) {
    const response = await fetch(new URL(asset + '.glb', base), { signal: abort.signal });
    if (!response.ok) throw new Error(`${asset}: HTTP ${response.status}`);
    const data = await response.arrayBuffer(); if (disposed) return;
    const gltf = await loader.parseAsync(data, base.href);
    if (disposed) { disposeTree(gltf.scene); return; }
    return prepare(asset, gltf);
  }
  const loading = (async () => {
    // Two decode workers at a time keep the initial load predictable.
    const results = new Array(6); let next = 0;
    async function worker() { while (next < MODULES.length && !disposed) { const index = next++; results[index] = await load(MODULES[index]); } }
    const settled = await Promise.allSettled([worker(), worker()]);
    const error = settled.find(r => r.status === 'rejected');
    if (disposed) return;
    if (error) throw error.reason;
    entries.push(...results); if (entries.some(e => !e)) throw new Error('A model could not be loaded.');
    // Compile every material before the loop starts, to avoid shader stalls on scene changes.
    for (const e of entries) e.holder.visible = true;
    if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera);
    if (disposed) return;
    ready = true; fallback.style.display = 'none'; canvas.style.display = 'block';
    applyState(); emit('iungo-hero-ready', { duration, modules: MODULES }); resolveReady({ ok: true }); wake();
  })().catch(error => {
    if (disposed) return;
    failed = true; canvas.style.display = 'none'; fallback.style.display = 'block';
    cancelAnimationFrame(raf); raf = 0; emit('iungo-hero-error', error); resolveReady({ ok: false, error });
  }).finally(() => { decoder.dispose(); });

  function dispose() {
    if (disposed) return; disposed = true; abort.abort(); cancelAnimationFrame(raf); resolveReady({ ok: false, disposed: true });
    ro.disconnect(); io.disconnect();
    canvas.removeEventListener('click', resumeFromTarget); canvas.removeEventListener('keydown', resumeKey);
    canvas.removeEventListener('pointerenter', enter); canvas.removeEventListener('pointerleave', leave); canvas.removeEventListener('pointercancel', leave); canvas.removeEventListener('webglcontextlost', contextLost);
    media.removeEventListener('change', reducedChanged); document.removeEventListener('visibilitychange', visibilityChanged);
    // A late decoder result is cleaned by load(); workers are released in loading.finally().
    geometries.forEach(g => g.dispose()); materials.forEach(m => m.dispose()); textures.forEach(t => t.dispose()); environment.dispose();
    fx.dispose(); scene.environment = null; scene.clear(); renderer.renderLists.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); fallback.remove();
  }
  dispose.ready = readyPromise;
  dispose.pause = (value = true) => { paused = waitingForClick || !!value; last = 0; wake(); };
  dispose.seek = value => { if (!Number.isFinite(value)) throw new TypeError('Finite time required'); seconds = ((value % duration) + duration) % duration; shineElapsed = null; if (waitingForClick) setWaiting(false); last = 0; wake(); };
  dispose.getState = () => ({ ready, failed, disposed, seconds, duration, phase, module: MODULES[phase] || null, paused, waitingForClick, shineActive: shineElapsed !== null, shineStrength: arrivalShine.strength.value, shineMaterials: entries.find(e => e.asset === 'engagement')?.materials.size || 0, targetStopSeconds: targetStopTime(duration), reducedMotion: media.matches, inView, renders, angle, visibleModules: entries.filter(e => e.holder.visible).map(e => ({ module: e.asset, weight: e.weight })), contextLost: renderer.getContext().isContextLost(), memory: { ...renderer.info.memory }, targetHit, targetDistance, drawCalls: renderer.info.render.calls });
  return dispose;
}
