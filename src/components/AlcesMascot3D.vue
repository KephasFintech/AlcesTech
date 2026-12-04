<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useMascotStage } from '@/composables/useMascotStage';

const { handScreenPos } = useMascotStage();

const props = defineProps({
  animation: {
    type: String,
    default: 'hablando',
  },
  reactionKey: {
    type: Number,
    default: 0,
  },
  surgeKey: {
    type: Number,
    default: 0,
  },
  autoReturnIdle: {
    type: Boolean,
    default: true,
  },
  mini: {
    type: Boolean,
    default: false,
  },
  offsetLeft: {
    type: Boolean,
    default: false,
  },
  paused: {
    type: Boolean,
    default: false,
  },
  facingY: {
    type: Number,
    default: null,
  },
  trackHands: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['poke', 'loaded', 'base-position']);

const containerRef = ref(null);
const isLoading = ref(true);
const loadError = ref(false);

let renderer = null;
let scene = null;
let camera = null;
let mixer = null;
let modelGroup = null;
let fiberGroup = null;
let risingParticles = null;
let traceMatRef = null;
let ringMats = [];
let dataPulses = [];
let surgeEnergy = 0;
let actions = {};
let activeAction = null;
let clock = null;
let animFrameId = null;
let idleTimer = null;
let resizeObserver = null;
let targetRotY = 0;
let isTabHidden = false;
let visibilityHandler = null;
let leftHandBone = null;
let rightHandBone = null;
const tmpLeftHand = new THREE.Vector3();
const tmpRightHand = new THREE.Vector3();
const tmpMidHand = new THREE.Vector3();

const playAnimation = (name, returnToIdleAfterMs = 0) => {
  if (!mixer || !Object.keys(actions).length) return;
  if (idleTimer) {
    clearTimeout(idleTimer);
    idleTimer = null;
  }

  const next = actions[name] || actions.idle || Object.values(actions)[0];
  if (!next) return;

  if (activeAction && activeAction !== next) {
    activeAction.fadeOut(0.28);
    next.reset().fadeIn(0.28).play();
  } else if (!activeAction) {
    next.reset().play();
  } else if (name !== 'idle') {
    next.reset().play();
  }

  activeAction = next;

  if (returnToIdleAfterMs > 0 && name !== 'idle' && name !== 'depressed' && actions.idle) {
    idleTimer = setTimeout(() => {
      playAnimation('idle', 0);
    }, returnToIdleAfterMs);
  }
};

watch(
  () => [props.animation, props.reactionKey],
  ([newAnim]) => {
    if (!props.autoReturnIdle) {
      playAnimation(newAnim, 0);
      return;
    }
    const durationMap = {
      clap: 2400,
      hablando: 3400,
      frustrated_01: 2400,
      greet_01: 2600,
      wave_goodbye_02: 3400,
      agree: 2400,
      lift: 5400,
      run: 0,
      depressed: 0,
      idle: 0,
    };
    const ms = durationMap[newAnim] ?? 2800;
    playAnimation(newAnim, ms);
  }
);

watch(
  () => props.surgeKey,
  () => {
    surgeEnergy = 1.0;
  }
);

const onPointerMove = (e) => {
  const el = containerRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  targetRotY = THREE.MathUtils.clamp(nx * 0.28, -0.35, 0.35);
};

const createShirtPrintTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Subtle dark backing gradient so print reads crisply on black hoodie
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // "ALCES" in crisp white
  ctx.font = '800 76px "Outfit", "Inter", sans-serif';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#ffffff';
  ctx.fillText('ALCES', 256, 74);

  // "TECH" in Alces Tech cyan
  ctx.font = '800 54px "Outfit", "Inter", sans-serif';
  ctx.shadowColor = 'rgba(0, 184, 255, 0.45)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#00b8ff';
  ctx.fillText('TECH', 256, 138);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

const attachShirtPrint = (model) => {
  const chestBone =
    model.getObjectByName('mixamorig:Spine1') ||
    model.getObjectByName('mixamorig:Spine2');
  if (!chestBone) return;

  model.updateMatrixWorld(true);

  const boneWorldPos = new THREE.Vector3();
  chestBone.getWorldPosition(boneWorldPos);

  // Aim slightly below the collar right onto the black hoodie chest
  const targetPoint = new THREE.Vector3(boneWorldPos.x, boneWorldPos.y + 0.02, boneWorldPos.z);

  const raycaster = new THREE.Raycaster(
    new THREE.Vector3(targetPoint.x, targetPoint.y, targetPoint.z + 2.5),
    new THREE.Vector3(0, 0, -1)
  );

  const meshes = [];
  model.traverse((child) => {
    if (child.isMesh) meshes.push(child);
  });

  const hits = raycaster.intersectObjects(meshes, false);
  const surfaceWorld = hits.length
    ? hits[0].point.clone().add(new THREE.Vector3(0, 0, 0.012))
    : new THREE.Vector3(targetPoint.x, targetPoint.y, targetPoint.z + 0.22);

  // Curved print geometry hugging the torso slightly
  const radius = 0.22;
  const arcAngle = 0.95;
  const height = 0.14;
  const geo = new THREE.CylinderGeometry(
    radius,
    radius,
    height,
    24,
    1,
    true,
    -arcAngle / 2,
    arcAngle
  );

  const mat = new THREE.MeshStandardMaterial({
    map: createShirtPrintTexture(),
    transparent: true,
    roughness: 0.55,
    metalness: 0.05,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });

  const printMesh = new THREE.Mesh(geo, mat);

  // Convert desired world position into chestBone local space
  const localPos = chestBone.worldToLocal(surfaceWorld.clone());
  // Account for bone scale so print stays exact world size
  const boneWorldScale = new THREE.Vector3();
  chestBone.getWorldScale(boneWorldScale);
  const invScale = boneWorldScale.x ? 1 / boneWorldScale.x : 1;

  printMesh.scale.setScalar(invScale);
  // Shift cylinder center back by radius along local Z so front arc sits on surface
  printMesh.position.copy(localPos);
  printMesh.position.z -= radius * invScale;

  chestBone.add(printMesh);
};

onMounted(() => {
  const container = containerRef.value;
  if (!container) return;

  const width = container.clientWidth || 320;
  const height = container.clientHeight || 420;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x09090b, 0.13);

  const lookX = props.offsetLeft && !props.mini ? 0.36 : 0;
  camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
  camera.position.set(lookX, 1.32, 4.45);
  camera.lookAt(lookX, 1.08, 0);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  const maxDpr = window.innerWidth <= 991 ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  container.appendChild(renderer.domElement);

  // Studio 3-point lighting with Alces Tech cyan rim light
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.25);
  hemiLight.position.set(0, 8, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
  keyLight.position.set(2.5, 4.5, 4.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.75);
  fillLight.position.set(-3, 2.5, 2);
  scene.add(fillLight);

  const cyanRim = new THREE.DirectionalLight(0x00b8ff, 2.2);
  cyanRim.position.set(-2.2, 3.5, -3.5);
  scene.add(cyanRim);

  // 3D Solid Pedestal + Perspective Metadata Fiber Network (only on full Inicio view, hidden in mini views)
  const outerRimWorldPoints = [];
  ringMats = [];
  dataPulses = [];
  fiberGroup = null;
  traceMatRef = null;

  if (!props.mini) {
    fiberGroup = new THREE.Group();
    fiberGroup.position.y = 0.012;
    scene.add(fiberGroup);

    // Solid matte-black metallic pedestal disc grounded on the 3D floor
    const baseDiscGeo = new THREE.CylinderGeometry(0.9, 1.0, 0.12, 64);
    const baseDiscMat = new THREE.MeshStandardMaterial({
      color: 0x0e131d,
      metalness: 0.62,
      roughness: 0.34,
    });
    const baseDisc = new THREE.Mesh(baseDiscGeo, baseDiscMat);
    baseDisc.position.y = -0.068;
    fiberGroup.add(baseDisc);

    // Subtle inner raised tech plate
    const innerPlateGeo = new THREE.CylinderGeometry(0.5, 0.56, 0.02, 48);
    const innerPlateMat = new THREE.MeshStandardMaterial({
      color: 0x151d2b,
      metalness: 0.68,
      roughness: 0.28,
    });
    const innerPlate = new THREE.Mesh(innerPlateGeo, innerPlateMat);
    innerPlate.position.y = -0.008;
    fiberGroup.add(innerPlate);

    // Refined thin glowing outer rim bezel
    const bezelGeo = new THREE.TorusGeometry(0.9, 0.012, 12, 64);
    const bezelMat = new THREE.MeshBasicMaterial({
      color: 0x00b8ff,
      transparent: true,
      opacity: 0.55,
    });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.y = -0.006;
    fiberGroup.add(bezel);

    // Subtle concentric tech rings inlaid on the solid surface
    ringMats = [{ mat: bezelMat, baseOpacity: 0.55 }];
    [0.52, 0.74].forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r - 0.007, r, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00b8ff,
        transparent: true,
        opacity: idx === 1 ? 0.32 : 0.18,
        side: THREE.DoubleSide,
      });
      ringMats.push({ mat: ringMat, baseOpacity: idx === 1 ? 0.32 : 0.18 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.005;
      fiberGroup.add(ring);
    });

    // Unified 3D Fiber-Optic Metadata Traces extending from the 3D floor straight into the pedestal
    const traceVertices = [];
    const nodePositions = [];
    const paths = [];
    const branchCount = 16;

    for (let i = 0; i < branchCount; i++) {
      const angle = (i / branchCount) * Math.PI * 2;
      const r0 = 0.28;
      const rRim = 0.9;
      const rMid = 1.55 + (i % 3) * 0.22;
      const bendAngle = angle + (i % 2 === 0 ? 0.14 : -0.14);
      const rFar = 2.15 + (i % 2) * 0.35;

      const p0 = new THREE.Vector3(Math.cos(angle) * r0, 0.004, Math.sin(angle) * r0);
      const pRim = new THREE.Vector3(Math.cos(angle) * rRim, 0.004, Math.sin(angle) * rRim);
      const pDrop = new THREE.Vector3(Math.cos(angle) * (rRim + 0.12), -0.112, Math.sin(angle) * (rRim + 0.12));
      const pMid = new THREE.Vector3(Math.cos(angle) * rMid, -0.112, Math.sin(angle) * rMid);
      const pFar = new THREE.Vector3(Math.cos(bendAngle) * rFar, -0.112, Math.sin(bendAngle) * rFar);

      traceVertices.push(p0.x, p0.y, p0.z, pRim.x, pRim.y, pRim.z);
      traceVertices.push(pRim.x, pRim.y, pRim.z, pDrop.x, pDrop.y, pDrop.z);
      traceVertices.push(pDrop.x, pDrop.y, pDrop.z, pMid.x, pMid.y, pMid.z);
      traceVertices.push(pMid.x, pMid.y, pMid.z, pFar.x, pFar.y, pFar.z);

      nodePositions.push(pRim, pMid);
      outerRimWorldPoints.push({ angle, vec: new THREE.Vector3(pRim.x, 0.012, pRim.z) });
      paths.push({ p0, p1: pRim, p2: pMid, p3: pFar });
    }

    const traceGeo = new THREE.BufferGeometry();
    traceGeo.setAttribute('position', new THREE.Float32BufferAttribute(traceVertices, 3));
    const traceMat = new THREE.LineBasicMaterial({
      color: 0x00b8ff,
      transparent: true,
      opacity: 0.45,
    });
    traceMatRef = traceMat;
    fiberGroup.add(new THREE.LineSegments(traceGeo, traceMat));

    const nodeGeo = new THREE.CircleGeometry(0.026, 16);
    const cyanNodeMat = new THREE.MeshBasicMaterial({
      color: 0x00b8ff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const emeraldNodeMat = new THREE.MeshBasicMaterial({
      color: 0x10d98b,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });

    nodePositions.forEach((pos, idx) => {
      const dot = new THREE.Mesh(nodeGeo, idx % 3 === 0 ? emeraldNodeMat : cyanNodeMat);
      dot.rotation.x = -Math.PI / 2;
      dot.position.set(pos.x, pos.y + 0.004, pos.z);
      fiberGroup.add(dot);
    });

    const pulseGeo = new THREE.SphereGeometry(0.024, 10, 10);
    paths.forEach((path, idx) => {
      const pulseMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0x00d8ff : 0x10d98b,
        transparent: true,
        opacity: 0.95,
      });
      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      fiberGroup.add(pulse);
      dataPulses.push({
        mesh: pulse,
        path,
        t: (idx / paths.length) % 1,
        speed: 0.28 + (idx % 3) * 0.09,
      });
    });
  }

  modelGroup = new THREE.Group();
  scene.add(modelGroup);

  const loader = new GLTFLoader();
  loader.load(
    '/models/alcito.glb',
    (gltf) => {
      const model = gltf.scene;

      // Auto-normalize height and center feet at y = 0
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      const targetHeight = 2.05;
      const scale = targetHeight / (size.y || 1);
      model.scale.setScalar(scale);

      box.setFromObject(model);
      box.getCenter(center);
      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= box.min.y;

      modelGroup.add(model);
      leftHandBone = null;
      rightHandBone = null;
      model.traverse((obj) => {
        if (!leftHandBone && /lefthand$/i.test(obj.name)) leftHandBone = obj;
        if (!rightHandBone && /righthand$/i.test(obj.name)) rightHandBone = obj;
      });

      if (gltf.animations && gltf.animations.length) {
        mixer = new THREE.AnimationMixer(model);
        gltf.animations.forEach((clip) => {
          actions[clip.name] = mixer.clipAction(clip);
        });

        // Clean semantic aliases for the merged Alcito 3D clips
        const liftClip = gltf.animations.find((c) =>
          c.name.toLowerCase().includes('lift')
        );
        if (liftClip) {
          actions.lift = actions[liftClip.name];
        }
        if (!actions.idle) {
          actions.idle =
            actions.standing_relax ||
            actions.agree ||
            actions.greet_01 ||
            actions.hablando ||
            Object.values(actions)[0];
        }

        const initialAnim = actions.wave_goodbye_02
          ? 'wave_goodbye_02'
          : props.animation || 'hablando';
        playAnimation(initialAnim, 3400);
      }

      isLoading.value = false;
      emit('loaded', Object.keys(actions));
    },
    undefined,
    () => {
      isLoading.value = false;
      loadError.value = true;
    }
  );

  clock = new THREE.Clock();

  visibilityHandler = () => {
    isTabHidden = document.hidden;
    if (!isTabHidden && clock) clock.getDelta();
  };
  document.addEventListener('visibilitychange', visibilityHandler);

  const animate = () => {
    animFrameId = requestAnimationFrame(animate);
    if (isTabHidden || props.paused) return;
    const delta = Math.min(clock.getDelta(), 0.05);
    if (mixer) mixer.update(delta);
    if (modelGroup) {
      const desiredY = props.facingY !== null ? props.facingY : targetRotY;
      const lerpSpeed = props.facingY !== null ? 0.16 : 0.06;
      modelGroup.rotation.y += (desiredY - modelGroup.rotation.y) * lerpSpeed;
    }
    if (props.trackHands && leftHandBone && rightHandBone && containerRef.value && camera) {
      modelGroup.updateMatrixWorld(true);
      leftHandBone.getWorldPosition(tmpLeftHand);
      rightHandBone.getWorldPosition(tmpRightHand);
      tmpMidHand.addVectors(tmpLeftHand, tmpRightHand).multiplyScalar(0.5);
      // Offset above head/antlers (model height is 2.05) so the WhatsApp button never covers Alcito's face
      tmpMidHand.y += 0.78;
      tmpMidHand.project(camera);
      const rect = containerRef.value.getBoundingClientRect();
      handScreenPos.value = {
        x: rect.left + (tmpMidHand.x * 0.5 + 0.5) * rect.width,
        y: rect.top + (-tmpMidHand.y * 0.5 + 0.5) * rect.height,
      };
    }
    if (fiberGroup) {
      if (surgeEnergy > 0.005) {
        surgeEnergy = Math.max(0, surgeEnergy - delta * 1.15);
      } else {
        surgeEnergy = 0;
      }

      const speedBoost = 1 + surgeEnergy * 3.8;

      if (traceMatRef) {
        traceMatRef.opacity = 0.45 + surgeEnergy * 0.55;
      }
      for (const r of ringMats) {
        r.mat.opacity = Math.min(1, r.baseOpacity + surgeEnergy * 0.65);
      }

      for (const p of dataPulses) {
        // Pulses travel smoothly INWARD across the 3D floor (p3 -> p2 -> p1 -> p0) right into Alces!
        p.t = (p.t + delta * p.speed * speedBoost) % 1;
        if (p.t < 0.45) {
          p.mesh.position.lerpVectors(p.path.p3, p.path.p2, p.t / 0.45);
        } else if (p.t < 0.8) {
          p.mesh.position.lerpVectors(p.path.p2, p.path.p1, (p.t - 0.45) / 0.35);
        } else {
          p.mesh.position.lerpVectors(p.path.p1, p.path.p0, (p.t - 0.8) / 0.2);
        }
        const pulseScale = 1 + surgeEnergy * 0.9;
        p.mesh.scale.setScalar(pulseScale);
      }
    }
    if (risingParticles) {
      const posAttr = risingParticles.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        let y = posAttr.getY(i) + delta * (0.14 + surgeEnergy * 0.45);
        if (y > 2.9) y = 0.08;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      risingParticles.rotation.y += delta * 0.04;
    }
    renderer.render(scene, camera);
  };
  animate();

  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const emitBaseScreenPos = () => {
    if (!container || !camera) return;
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 420;
    camera.updateMatrixWorld();

    const projectPt = (vec) => {
      const v = vec.clone().project(camera);
      return {
        x: (v.x * 0.5 + 0.5) * w,
        y: (-v.y * 0.5 + 0.5) * h,
      };
    };

    const center = projectPt(new THREE.Vector3(0, 0.01, 0));
    const rimNodes = outerRimWorldPoints.map((item) => ({
      angle: item.angle,
      ...projectPt(item.vec),
    }));

    emit('base-position', { ...center, rimNodes });
  };

  emitBaseScreenPos();

  resizeObserver = new ResizeObserver(() => {
    if (!container || !renderer || !camera) return;
    const w = container.clientWidth || 320;
    const h = container.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    emitBaseScreenPos();
  });
  resizeObserver.observe(container);
});

onUnmounted(() => {
  if (idleTimer) clearTimeout(idleTimer);
  if (animFrameId) cancelAnimationFrame(animFrameId);
  if (visibilityHandler) document.removeEventListener('visibilitychange', visibilityHandler);
  window.removeEventListener('pointermove', onPointerMove);
  resizeObserver?.disconnect();
  if (renderer) {
    renderer.dispose();
    renderer.domElement?.remove();
  }
});
</script>

<template>
  <div
    class="mascot-viewport"
    ref="containerRef"
    role="button"
    tabindex="0"
    aria-label="Interactuar con Alces, asistente 3D de Alces Tech"
    @click="emit('poke')"
    @keydown.enter.prevent="emit('poke')"
  >
    <div v-if="isLoading" class="mascot-loader">
      <div class="spinner-border spinner-border-sm text-info" role="status"></div>
      <span>Cargando a Alces 3D...</span>
    </div>
    <div v-else-if="loadError" class="mascot-loader">
      <span>No se pudo cargar el modelo 3D</span>
    </div>
  </div>
</template>

<style scoped>
.mascot-viewport {
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  user-select: none;
  outline: none;
}

.mascot-viewport :deep(canvas) {
  display: block;
  width: 100% !important;
  height: 100% !important;
}

.mascot-loader {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #cbd5e1;
  font-size: 0.82rem;
  font-weight: 500;
}
</style>
