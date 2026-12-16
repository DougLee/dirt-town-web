import * as THREE from 'three';
import {
  MAT,
  MAT_INFO,
  CAMPAIGN_STAGES,
  SHOP_ITEMS,
  LANDMARKS,
  WORKSHOP_PRESETS,
  DEFAULT_MOD_CONFIG,
  encodeModShareToken,
  decodeModShareToken,
  generateRandomContract,
  getContractProgress,
} from './constants.js';
import { TerrainSystem } from './terrain.js';
import { DirtParticleSystem } from './particles.js';
import { createFleet } from './vehicles.js';
import { SoundEngine } from './audio.js';
import { HudUI } from './ui.js';
import { addInkOutline, toonMat } from './toon.js';
import {
  hasSavedGame,
  saveGameState,
  loadGameState,
  clearSavedGame,
} from './save.js';

export function emitIframeEvent(eventName, payload = {}) {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { source: 'dirt-town-web', event: eventName, ...payload },
        '*'
      );
    }
  } catch (_) {
    // ignore cross-origin postMessage issues
  }
}

let _bootedInstance = null;

export function bootGame({ autoload = true } = {}) {
  if (_bootedInstance) return _bootedInstance;

  // ==================== THREE.JS SCENE SETUP ====================
  const container = document.getElementById('game-container');
  const canvas = document.getElementById('game-canvas');
  const isMobileGpu = Boolean(window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth <= 900);
  const cpuCores = navigator.hardwareConcurrency || 4;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobileGpu,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileGpu ? (cpuCores <= 4 ? 1.0 : 1.25) : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isMobileGpu && cpuCores <= 4 ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  } else if (THREE.sRGBEncoding) {
    renderer.outputEncoding = THREE.sRGBEncoding;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x7ac3f2);
  scene.fog = new THREE.Fog(0x9bd2f5, 115, 295);

  const camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.25, 480);

  const hemiLight = new THREE.HemisphereLight(0xd9f0ff, 0x5c7238, 0.9);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff5db, 1.55);
  sunLight.position.set(60, 88, 42);
  sunLight.castShadow = true;
  const shadowSize = isMobileGpu ? (cpuCores <= 4 ? 512 : 1024) : 2048;
  sunLight.shadow.mapSize.width = shadowSize;
  sunLight.shadow.mapSize.height = shadowSize;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 260;
  const shadowBounds = 90;
  sunLight.shadow.camera.left = -shadowBounds;
  sunLight.shadow.camera.right = shadowBounds;
  sunLight.shadow.camera.top = shadowBounds;
  sunLight.shadow.camera.bottom = -shadowBounds;
  sunLight.shadow.bias = -0.0008;
  scene.add(sunLight);

  // Stylized Nordic sky clouds across the 280m horizon
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xf8fbff, transparent: true, opacity: 0.88 });
  for (let c = 0; c < 18; c++) {
    const cg = new THREE.Group();
    const a = (c / 18) * Math.PI * 2;
    const r = 135 + (c % 3) * 28;
    cg.position.set(Math.cos(a) * r, 46 + (c % 4) * 6, Math.sin(a) * r);
    for (let b = 0; b < 3; b++) {
      const puff = new THREE.Mesh(new THREE.BoxGeometry(10 + b * 2.5, 3.0, 6 + (b % 2) * 2.5), cloudMat);
      puff.position.set((b - 1) * 6, (b % 2) * 1.2, 0);
      cg.add(puff);
    }
    scene.add(cg);
  }

  // Raindrop particle pool for dynamic Rain weather
  const RAIN_COUNT = 260;
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(RAIN_COUNT * 3);
  for (let i = 0; i < RAIN_COUNT; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 70;
    rainPos[i * 3 + 1] = Math.random() * 26;
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 70;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainPoints = new THREE.Points(
    rainGeo,
    new THREE.PointsMaterial({ color: 0xcbe8ff, size: 0.35, transparent: true, opacity: 0.65 })
  );
  rainPoints.visible = false;
  scene.add(rainPoints);

  // 3D Floating Directional Arrow above the active vehicle
  const guideArrow = new THREE.Group();
  const arrowCone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.15, 6), toonMat(0xffd230));
  arrowCone.rotation.x = Math.PI / 2;
  arrowCone.position.z = 0.45;
  addInkOutline(arrowCone, { edgeThreshold: 25 });
  const arrowShaft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.9), toonMat(0xffd230));
  arrowShaft.position.z = -0.35;
  addInkOutline(arrowShaft, { edgeThreshold: 25 });
  guideArrow.add(arrowCone, arrowShaft);
  guideArrow.visible = false;
  scene.add(guideArrow);

  // ==================== GAME SYSTEMS ====================
  const terrain = new TerrainSystem(scene);
  const particles = new DirtParticleSystem(scene);
  const audio = new SoundEngine();
  const fleet = createFleet(scene, terrain);

  let activeVehicle = fleet.find((v) => v.id === 'dozer');
  let playing = false;
  let manualStageId = null;
  let autoSaveTimer = 0;
  let statsTelemetryTimer = 0;
  let fullMapFrame = 0;

  // First-15s onboarding micro-coach state
  let coachStep = -1; // -1=hidden, 0=lower blade, 1=push forward, 2=done banner
  let coachDoneTimer = 0;

  // Batched floating popup accumulators (for crisp non-spammy delivery/load popups)
  const popBatch = {
    loadTonnes: 0,
    loadMat: MAT.SAND,
    loadPos: new THREE.Vector3(),
    loadTimer: 0,
    deliverTonnes: 0,
    deliverCash: 0,
    deliverMat: MAT.SAND,
    deliverPos: new THREE.Vector3(),
    deliverTimer: 0,
  };

  function makeFreshState() {
    const base = {
      money: 0,
      dirtMoved: 0,
      treesFelled: 0,
      crossedEastBank: false,
      gravelLoaded: 0,
      gravelLaidAtFord: 0,
      sandLoaded: 0,
      sandHauled: 0,
      azuriteHauled: 0,
      roadCompacted: 0,
      foundTruck: false,
      riverJumped: false,
      boulderSummit: false,
      boughtMachine: false,
      swampDrained: false,
      swampDrainPct: 0,
      stuntRings: [],
      completedStages: [],
      upgrades: {
        engine_upgrade: false,
        mega_bed: false,
        road_compactor: false,
        auto_conveyor: false,
      },
      bestJumpMeters: 0,
      weather: 'sunny',
      contractsDone: 0,
      contractJumpBest: 0,
      activeContract: null,
      onboardingDone: false,
    };
    base.activeContract = generateRandomContract(base);
    return base;
  }

  const gameState = makeFreshState();

  function emitStatsUpdate() {
    emitIframeEvent('stats-update', {
      money: +gameState.money.toFixed(2),
      stagesDone: gameState.completedStages.length,
      totalStages: CAMPAIGN_STAGES.length,
      contractsDone: gameState.contractsDone || 0,
      bestJumpMeters: +gameState.bestJumpMeters.toFixed(1),
      sandHauled: +gameState.sandHauled.toFixed(1),
      azuriteHauled: +gameState.azuriteHauled.toFixed(1),
      swampDrained: Boolean(gameState.swampDrained),
      stuntRings: gameState.stuntRings.length,
    });
  }

  // ==================== WEATHER LIGHTING ====================
  function applyWeather(mode) {
    gameState.weather = mode;
    if (mode === 'sunny') {
      scene.background.setHex(0x7ac3f2);
      scene.fog.color.setHex(0x9bd2f5);
      sunLight.color.setHex(0xfff5db);
      sunLight.intensity = 1.55;
      hemiLight.intensity = 0.9;
      rainPoints.visible = false;
    } else if (mode === 'sunset') {
      scene.background.setHex(0xe8945a);
      scene.fog.color.setHex(0xeba875);
      sunLight.color.setHex(0xffa45b);
      sunLight.intensity = 1.35;
      hemiLight.intensity = 0.68;
      rainPoints.visible = false;
    } else {
      scene.background.setHex(0x637b94);
      scene.fog.color.setHex(0x748ca3);
      sunLight.color.setHex(0xd4e2f0);
      sunLight.intensity = 0.85;
      hemiLight.intensity = 0.72;
      rainPoints.visible = true;
    }
  }

  // ==================== INPUT & CAMERA STATE ====================
  const input = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    toolUp: false,
    toolDown: false,
    actionPrimary: false,
    actionSecondary: false,
    quickLoad: false,
    turretLeft: false,
    turretRight: false,
    boost: false,
    joyThrottle: 0,
    joySteer: 0,
  };

  let cameraMode = 'chase'; // 'chase' | 'cab' | 'overhead'
  let camYawOffset = 0.28;
  let camPitch = 0.44;
  let camDist = 14.5;
  let overheadHeight = 54;
  let isDragging = false;
  let dragPointerId = null;
  let lastMouseX = 0;
  let lastMouseY = 0;
  const camTarget = new THREE.Vector3();
  const tmpEyeWorld = new THREE.Vector3();
  const tmpLookWorld = new THREE.Vector3();

  function cycleCameraMode() {
    const order = ['chase', 'cab', 'overhead'];
    cameraMode = order[(order.indexOf(cameraMode) + 1) % order.length];
    ui.updateCameraButton(cameraMode);
    const label = cameraMode === 'cab' ? 'Cab View (1st Person)' : cameraMode === 'overhead' ? 'Overhead Construction View' : 'Chase Camera';
    ui.toast(`Camera: ${label}`);
    return cameraMode;
  }

  // ==================== CAMPAIGN & INFINITE CONTRACTS LOGIC ====================
  function getActiveStageAndStep() {
    let stage = null;
    if (manualStageId) {
      const picked = CAMPAIGN_STAGES.find((s) => s.id === manualStageId);
      if (picked && !gameState.completedStages.includes(picked.id)) {
        stage = picked;
      } else {
        manualStageId = null;
      }
    }
    if (!stage) {
      stage = CAMPAIGN_STAGES.find((s) => !gameState.completedStages.includes(s.id)) || null;
    }
    if (!stage) return { stage: null, step: null };
    const step = stage.steps.find((st) => !st.check(gameState)) || stage.steps[stage.steps.length - 1];
    return { stage, step };
  }

  function checkCampaignAndContracts() {
    let changed = false;
    for (const stage of CAMPAIGN_STAGES) {
      if (gameState.completedStages.includes(stage.id)) continue;
      const allDone = stage.steps.every((st) => st.check(gameState));
      if (allDone) {
        gameState.completedStages.push(stage.id);
        gameState.money += stage.reward;
        audio.playCashChime();
        particles.spawnCelebrationBurst(activeVehicle.pos.x, activeVehicle.pos.y, activeVehicle.pos.z);
        ui.spawnFloatingPopup(`+$${stage.reward} STAGE ${stage.num}!`, activeVehicle.pos, 'money');
        ui.toast(`STAGE COMPLETE: Stage ${stage.num} — ${stage.title} (+$${stage.reward})`, 'money');
        emitIframeEvent('stage-complete', {
          stage: stage.id,
          stageNum: stage.num,
          title: stage.title,
          reward: stage.reward,
          stagesDone: gameState.completedStages.length,
          totalMoney: +gameState.money.toFixed(2),
        });
        changed = true;
      }
    }

    // Check active infinite contract!
    if (!gameState.activeContract) {
      gameState.activeContract = generateRandomContract(gameState);
    }
    const c = gameState.activeContract;
    const cProg = getContractProgress(c, gameState);
    if (cProg.done) {
      gameState.money += c.reward;
      gameState.contractsDone = (gameState.contractsDone || 0) + 1;
      gameState.contractJumpBest = 0;
      audio.playCashChime();
      particles.spawnCelebrationBurst(activeVehicle.pos.x, activeVehicle.pos.y, activeVehicle.pos.z);
      ui.spawnFloatingPopup(`+$${c.reward} CONTRACT!`, activeVehicle.pos, 'money');
      ui.toast(`CONTRACT COMPLETE: ${c.title} (+$${c.reward})`, 'money');
      emitIframeEvent('contract-complete', {
        contractId: c.id,
        title: c.title,
        reward: c.reward,
        contractsDone: gameState.contractsDone,
        totalMoney: +gameState.money.toFixed(2),
      });
      gameState.activeContract = generateRandomContract(gameState, c.kind);
      changed = true;
    }

    if (changed) {
      emitStatsUpdate();
      saveGameState(terrain, fleet, activeVehicle, gameState);
    }
  }

  function flushPopupBatches(dt) {
    if (popBatch.loadTonnes > 0.01) {
      popBatch.loadTimer += dt;
      if (popBatch.loadTimer >= 0.55 || popBatch.loadTonnes >= 2.8) {
        const name = (MAT_INFO[popBatch.loadMat]?.name || 'DIRT').toUpperCase();
        const kind = popBatch.loadMat === MAT.AZURITE ? 'ore' : 'sand';
        ui.spawnFloatingPopup(`+${popBatch.loadTonnes.toFixed(1)}t ${name}`, popBatch.loadPos, kind);
        popBatch.loadTonnes = 0;
        popBatch.loadTimer = 0;
      }
    }
    if (popBatch.deliverCash > 0.01) {
      popBatch.deliverTimer += dt;
      if (popBatch.deliverTimer >= 0.45 || popBatch.deliverCash >= 35) {
        const name = (MAT_INFO[popBatch.deliverMat]?.name || 'LOAD').toUpperCase();
        const kind = popBatch.deliverMat === MAT.AZURITE ? 'ore' : 'money';
        ui.spawnFloatingPopup(
          `+$${Math.round(popBatch.deliverCash)} ${name} (${popBatch.deliverTonnes.toFixed(1)}t)`,
          popBatch.deliverPos,
          kind
        );
        popBatch.deliverTonnes = 0;
        popBatch.deliverCash = 0;
        popBatch.deliverTimer = 0;
      }
    }
  }

  const vehicleCallbacks = {
    onDirtMoved(vol) {
      gameState.dirtMoved += vol * 2.2;
    },
    onTreeFelled(tree) {
      gameState.treesFelled++;
      if (tree) {
        ui.spawnFloatingPopup('PINE FELLED!', new THREE.Vector3(tree.x, terrain.getHeight(tree.x, tree.z), tree.z), 'sand');
      }
      if (gameState.treesFelled === 1) {
        ui.toast('Pine felled! Keep clearing a path to the River Ford!');
      }
    },
    onCrossedEastBank() {
      if (!gameState.crossedEastBank) {
        gameState.crossedEastBank = true;
        ui.toast('Reached the East Bank! Explore the Sand Pit, Mire Swamp & hidden truck!');
      }
    },
    onRoadCompacted(cells) {
      gameState.roadCompacted = (gameState.roadCompacted || 0) + cells * 0.45;
    },
    onMaterialLoaded(tonnes, matId, worldPos) {
      if (matId === MAT.GRAVEL) gameState.gravelLoaded += tonnes;
      if (matId === MAT.SAND) gameState.sandLoaded += tonnes;
      if (worldPos) {
        popBatch.loadTonnes += tonnes;
        popBatch.loadMat = matId;
        popBatch.loadPos.copy(worldPos);
      }
    },
    onGravelDumpedAtFord(tonnes) {
      gameState.gravelLaidAtFord += tonnes;
    },
    onMaterialDelivered(tonnes, matId, worldPos) {
      if (tonnes <= 0.001) return;
      let earned = 0;
      if (matId === MAT.SAND) {
        gameState.sandHauled += tonnes;
        earned = tonnes * (gameState.sandHauled > 40 ? MAT_INFO[MAT.SAND].pricePerTonne : 3.5);
      } else if (matId === MAT.AZURITE) {
        gameState.azuriteHauled += tonnes;
        earned = tonnes * MAT_INFO[MAT.AZURITE].pricePerTonne;
      } else {
        const rate = MAT_INFO[matId]?.pricePerTonne || 8;
        earned = tonnes * rate;
      }
      gameState.money += earned;
      if (worldPos) {
        popBatch.deliverTonnes += tonnes;
        popBatch.deliverCash += earned;
        popBatch.deliverMat = matId;
        popBatch.deliverPos.copy(worldPos);
      }
    },
    onRiverJump(dist) {
      if (!gameState.riverJumped) {
        gameState.riverJumped = true;
        particles.spawnCelebrationBurst(activeVehicle.pos.x, activeVehicle.pos.y, activeVehicle.pos.z);
        audio.playCashChime();
        ui.spawnFloatingPopup(`RIVER CLEARED! ${dist.toFixed(1)}m`, activeVehicle.pos, 'money');
        ui.toast(`RIVER JUMP CLEARED! ${dist.toFixed(1)}m!`, 'money');
        emitStatsUpdate();
      }
    },
    onBigJump(dist, airTime) {
      const bonus = Math.round(dist * 2.5);
      gameState.money += bonus;
      if (dist > gameState.bestJumpMeters) gameState.bestJumpMeters = dist;
      if (dist > (gameState.contractJumpBest || 0)) gameState.contractJumpBest = dist;
      audio.playCashChime();
      ui.spawnFloatingPopup(`+${dist.toFixed(0)}m JUMP · +$${bonus}`, activeVehicle.pos, 'money');
      ui.toast(`BIG AIR ${dist.toFixed(1)}m (${airTime.toFixed(1)}s) · +$${bonus}`, 'money');
      emitStatsUpdate();
    },
    onStuntRingHit(ring) {
      if (gameState.stuntRings.includes(ring.id)) return;
      gameState.stuntRings.push(ring.id);
      terrain.setStuntRingCollected(ring.id, true);
      gameState.money += 150;
      audio.playCashChime();
      particles.spawnCelebrationBurst(ring.x, ring.y, ring.z);
      ui.spawnFloatingPopup('+$150 RING!', new THREE.Vector3(ring.x, ring.y, ring.z), 'money');
      ui.toast(`STUNT RING ${ring.label} (${gameState.stuntRings.length}/5) · +$150`, 'money');
      emitStatsUpdate();
      saveGameState(terrain, fleet, activeVehicle, gameState);
    },
  };

  function selectVehicle(id) {
    const next = fleet.find((v) => v.id === id);
    if (!next || !next.unlocked) return;

    const onFoot = fleet.find((v) => v.type === 'onfoot');
    if (activeVehicle.type !== 'onfoot' && next.type === 'onfoot') {
      const sideX = Math.cos(activeVehicle.yaw) * 3.0;
      const sideZ = -Math.sin(activeVehicle.yaw) * 3.0;
      onFoot.pos.set(activeVehicle.pos.x + sideX, 0, activeVehicle.pos.z + sideZ);
      onFoot.pos.y = terrain.getHeight(onFoot.pos.x, onFoot.pos.z);
      onFoot.yaw = activeVehicle.yaw;
      onFoot.root.visible = true;
    } else if (next.type !== 'onfoot') {
      onFoot.root.visible = false;
    }

    activeVehicle = next;
    if (next.type === 'pickup' && !next.discovered) {
      next.discovered = true;
      gameState.foundTruck = true;
      gameState.money += 300;
      audio.playCashChime();
      particles.spawnCelebrationBurst(next.pos.x, next.pos.y, next.pos.z);
      ui.spawnFloatingPopup('+$300 RED PICKUP!', next.pos, 'money');
      ui.toast('HIDDEN RED PICKUP FOUND! +$300', 'money');
      saveGameState(terrain, fleet, activeVehicle, gameState);
    }
    camYawOffset = 0.28;
    camDist = next.type === 'hauler' ? 16.5 : next.type === 'dirtbike' || next.type === 'onfoot' ? 10 : 14.5;
  }

  function handleEnterExitKey() {
    if (activeVehicle.type === 'onfoot') {
      let best = null;
      let bestDist = 8.5;
      for (const v of fleet) {
        if (v.type === 'onfoot' || !v.unlocked) continue;
        const d = Math.hypot(v.pos.x - activeVehicle.pos.x, v.pos.z - activeVehicle.pos.z);
        if (d < bestDist) {
          bestDist = d;
          best = v;
        }
      }
      if (best) selectVehicle(best.id);
      else ui.toast('Walk closer to a vehicle & press [F]');
    } else {
      const pickup = fleet.find((v) => v.type === 'pickup');
      if (pickup && !pickup.discovered && Math.hypot(activeVehicle.pos.x - pickup.pos.x, activeVehicle.pos.z - pickup.pos.z) < 11) {
        selectVehicle('pickup');
        return;
      }
      selectVehicle('onfoot');
    }
  }

  function cycleVehicle() {
    const available = fleet.filter((v) => v.unlocked && v.type !== 'onfoot' && (v.discovered || v.type !== 'pickup'));
    const idx = available.indexOf(activeVehicle);
    const next = available[(idx + 1) % available.length];
    if (next) selectVehicle(next.id);
  }

  function toggleCompactorOnActive() {
    if (!gameState.upgrades.road_compactor) return;
    if (activeVehicle.type !== 'dozer' && activeVehicle.type !== 'loader') {
      ui.toast('Road Compactor fits Dozer & Loader');
      return;
    }
    const on = activeVehicle.toggleCompactor();
    audio.playHydraulic();
    ui.toast(on ? 'Road Compactor ON — drive over dirt/mud to pave high-grip road!' : 'Road Compactor OFF');
  }

  function startPlay(loadSave) {
    playing = true;
    document.body.classList.remove('poster-mode');
    audio.init();
    const urlParams = new URLSearchParams(window.location.search);
    const isWorkshopMode = urlParams.get('mode') === 'workshop';
    const initialModToken = urlParams.get('mod') || '';
    const reqVehicle = urlParams.get('vehicle') || '';
    const validReqVehicle = ['dozer', 'loader', 'hauler', 'excavator', 'pickup', 'dirtbike'].includes(reqVehicle)
      ? reqVehicle
      : '';

    if (loadSave && !isWorkshopMode) {
      const data = loadGameState(terrain, fleet, gameState);
      if (data) {
        for (const v of fleet) v.applyUpgrades(gameState.upgrades);
        applyWeather(gameState.weather || 'sunny');
        ui.updateWeatherButton(gameState.weather);
        const restored = fleet.find((v) => v.id === data.activeVehicleId) || fleet[0];
        selectVehicle(restored.id);
        coachStep = gameState.onboardingDone ? -1 : 0;
        ui.updateCoach(coachStep);
        ui.toast('Loaded saved site!');
      }
    } else if (isWorkshopMode) {
      unlockWorkshopFleet();
      coachStep = -1;
      ui.updateCoach(-1);
      if (initialModToken) {
        const decoded = decodeModShareToken(initialModToken);
        if (decoded) {
          selectVehicle(decoded.vehicle);
          activeVehicle.applyModConfig(decoded.config);
          ui.toast(`Loaded shared mod build: ${activeVehicle.label}!`, 'money');
        }
      } else {
        applyWorkshopPreset('snowplow-pickup', true);
        ui.toast('Workshop Mod Garage ready! Swap tools, paint & drive!');
      }
      camYawOffset = -0.68;
      camDist = 11.8;
      ui.toggleGarage(true);
      ui.renderGarage(activeVehicle, fleet);
    } else {
      coachStep = 0;
      ui.updateCoach(coachStep);
      ui.toast('Welcome to Flower Hill 280m! Follow the golden beam for Stage 1!');
      if (initialModToken) {
        unlockWorkshopFleet();
        const decoded = decodeModShareToken(initialModToken);
        if (decoded) {
          selectVehicle(decoded.vehicle);
          activeVehicle.applyModConfig(decoded.config);
        }
      }
    }

    if (validReqVehicle && !isWorkshopMode) {
      const targetVeh = fleet.find((v) => v.id === validReqVehicle);
      if (targetVeh) {
        targetVeh.unlocked = true;
        targetVeh.discovered = true;
        targetVeh.root.visible = true;
        if (targetVeh.type === 'pickup') {
          const distFromYard = Math.hypot(targetVeh.pos.x - LANDMARKS.yard.x, targetVeh.pos.z - LANDMARKS.yard.z);
          if (distFromYard > 45) {
            targetVeh.pos.set(LANDMARKS.yard.x + 8, terrain.getHeight(LANDMARKS.yard.x + 8, LANDMARKS.yard.z + 6), LANDMARKS.yard.z + 6);
            targetVeh.root.position.copy(targetVeh.pos);
          }
        }
        selectVehicle(targetVeh.id);
        if (validReqVehicle !== 'dozer') {
          coachStep = -1;
          ui.updateCoach(-1);
        }
        if (validReqVehicle === 'excavator') {
          ui.toast('Excavator Simulator Ready! Swing cab, dig trenches & load dirt!', 'money');
        } else if (validReqVehicle === 'dozer') {
          ui.toast('Bulldozer Sandbox Ready! Lower blade & grade Flower Hill!', 'money');
        }
      }
    }
    ui.hideTitle();
    container.focus();
    emitIframeEvent('play-started', { continued: Boolean(loadSave), autoload, workshop: isWorkshopMode });
    emitStatsUpdate();
  }

  function unlockWorkshopFleet() {
    for (const v of fleet) {
      if (v.type === 'onfoot') continue;
      v.unlocked = true;
      v.discovered = true;
      v.root.visible = true;
      if (v.type === 'pickup') {
        const distFromYard = Math.hypot(v.pos.x - LANDMARKS.yard.x, v.pos.z - LANDMARKS.yard.z);
        if (distFromYard > 45) {
          v.pos.set(LANDMARKS.yard.x + 8, terrain.getHeight(LANDMARKS.yard.x + 8, LANDMARKS.yard.z + 6), LANDMARKS.yard.z + 6);
          v.yaw = Math.PI * 0.35;
          v.root.position.copy(v.pos);
          v.root.rotation.y = v.yaw;
        }
      }
    }
  }

  function applyModConfigToActive(cfg, isSliding = false, presetId = '') {
    if (!activeVehicle || activeVehicle.type === 'onfoot') return;
    activeVehicle.applyModConfig(cfg);
    if (!isSliding) {
      audio.playHydraulic();
      emitIframeEvent('mod-applied', {
        vehicle: activeVehicle.id,
        attachment: activeVehicle.modConfig.attachment,
        paint: activeVehicle.modConfig.paint || 'stock',
        torque: activeVehicle.modConfig.torque,
        wheelScale: activeVehicle.modConfig.wheelScale,
        capacityMult: activeVehicle.modConfig.capacityMult,
        preset: presetId,
      });
      ui.renderGarage(activeVehicle, fleet);
      saveGameState(terrain, fleet, activeVehicle, gameState);
    }
  }

  function applyWorkshopPreset(presetId, silent = false) {
    const preset = WORKSHOP_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    unlockWorkshopFleet();
    selectVehicle(preset.vehicle);
    activeVehicle.applyModConfig({
      paint: preset.paint,
      attachment: preset.attachment,
      torque: preset.torque,
      wheelScale: preset.wheelScale,
      capacityMult: preset.capacityMult,
    });
    camYawOffset = -0.68;
    camDist = activeVehicle.type === 'hauler' ? 14.5 : 11.8;
    if (!silent) {
      audio.playCashChime();
      particles.spawnCelebrationBurst(activeVehicle.pos.x, activeVehicle.pos.y + 1.2, activeVehicle.pos.z);
      ui.toast(`Loaded Preset: ${preset.name}!`, 'money');
      emitIframeEvent('mod-applied', {
        vehicle: activeVehicle.id,
        attachment: preset.attachment,
        paint: preset.paint,
        torque: preset.torque,
        wheelScale: preset.wheelScale,
        capacityMult: preset.capacityMult,
        preset: preset.id,
      });
      saveGameState(terrain, fleet, activeVehicle, gameState);
    }
    ui.renderGarage(activeVehicle, fleet);
  }

  function copyCurrentModLink() {
    if (!activeVehicle || activeVehicle.type === 'onfoot') return;
    const token = encodeModShareToken(activeVehicle.id, activeVehicle.modConfig);
    const isMainHost = /(^|\.)dirt-town\.com$/i.test(window.location.hostname || '');
    const shareUrl = isMainHost
      ? `https://dirt-town.com/vehicle-mods-workshop-update?mod=${token}`
      : `${window.location.origin}${window.location.pathname}?mode=workshop&mod=${token}`;
    const done = () => ui.toast('Mod build link copied! Share your custom rig!', 'money');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(done).catch(() => ui.toast(`Link: ${shareUrl}`));
    } else {
      ui.toast(`Link: ${shareUrl}`);
    }
    emitIframeEvent('mod-shared', {
      vehicle: activeVehicle.id,
      attachment: activeVehicle.modConfig.attachment,
      token,
    });
  }

  // ==================== HUD INIT ====================
  const ui = new HudUI({
    hasSave: () => hasSavedGame(),
    onCycleCamera() {
      const m = cycleCameraMode();
      container.focus();
      return m;
    },
    onToggleFullMap() {
      const open = ui.toggleFullMap();
      if (open) {
        const { step } = getActiveStageAndStep();
        const wp = getActiveWaypoint(step);
        ui.renderFullMap(terrain, fleet, activeVehicle, wp, gameState.stuntRings);
      }
      container.focus();
    },
    onToggleGarage() {
      audio.init();
      const open = ui.toggleGarage();
      if (open) {
        if (activeVehicle.type === 'onfoot') selectVehicle('dozer');
        camYawOffset = -0.65;
        ui.renderGarage(activeVehicle, fleet);
      }
      container.focus();
    },
    onGarageOpened() {
      if (activeVehicle.type === 'onfoot') selectVehicle('dozer');
      ui.renderGarage(activeVehicle, fleet);
    },
    onGarageSelectVehicle(id) {
      audio.init();
      unlockWorkshopFleet();
      selectVehicle(id);
      camYawOffset = -0.68;
      camDist = activeVehicle.type === 'hauler' ? 14.5 : 11.8;
      ui.renderGarage(activeVehicle, fleet);
    },
    onApplyModPreset(presetId) {
      audio.init();
      applyWorkshopPreset(presetId, false);
    },
    onUpdateModConfig(cfg, isSliding) {
      audio.init();
      applyModConfigToActive(cfg, Boolean(isSliding));
    },
    onResetVehicleMod() {
      audio.init();
      applyModConfigToActive({ ...DEFAULT_MOD_CONFIG }, false, 'reset');
      ui.toast(`${activeVehicle.label} restored to factory stock`);
    },
    onCopyModLink() {
      copyCurrentModLink();
    },
    onDismissCoach() {
      coachStep = -1;
      gameState.onboardingDone = true;
      ui.updateCoach(-1);
    },
    onManualSave() {
      const ok = saveGameState(terrain, fleet, activeVehicle, gameState);
      ui.toast(ok ? 'Site & terrain saved!' : 'Save failed');
      container.focus();
    },
    onCycleWeather() {
      const order = ['sunny', 'sunset', 'rain'];
      const next = order[(order.indexOf(gameState.weather) + 1) % order.length];
      applyWeather(next);
      container.focus();
      return next;
    },
    onToggleMute() {
      audio.init();
      audio.setMuted(!audio.muted);
      return audio.muted;
    },
    onSelectVehicle(id) {
      audio.init();
      selectVehicle(id);
      container.focus();
    },
    onSelectStage(stageId) {
      manualStageId = stageId;
      container.focus();
    },
    onRerollContract() {
      const prevKind = gameState.activeContract?.kind || '';
      gameState.contractJumpBest = 0;
      gameState.activeContract = generateRandomContract(gameState, prevKind);
      ui.toast(`New Contract: ${gameState.activeContract.title} (+$${gameState.activeContract.reward})`);
      container.focus();
    },
    onSetRange(idx) {
      activeVehicle.setRange(idx);
      audio.playHydraulic();
      container.focus();
    },
    onJoystick(throttle, steer) {
      audio.init();
      input.joyThrottle = throttle;
      input.joySteer = steer;
    },
    onTouchHold(prop, active) {
      audio.init();
      input[prop] = active;
    },
    onMachineAction(act) {
      audio.init();
      if (act === 'light') activeVehicle.toggleLights();
      else if (act === 'brake') activeVehicle.toggleBrake();
      else if (act === 'enterExit') handleEnterExitKey();
      else if (act === 'cycleVehicle') cycleVehicle();
      else if (act === 'compactor') toggleCompactorOnActive();
      else if (act === 'nextRange') {
        activeVehicle.setRange((activeVehicle.rangeIndex + 1) % activeVehicle.ranges.length);
        audio.playHydraulic();
      } else if (act === 'autolevel' && activeVehicle.type === 'dozer') {
        activeVehicle.autoLevel = !activeVehicle.autoLevel;
        activeVehicle.floatMode = false;
        activeVehicle.autoLevelHeight = activeVehicle.pos.y + activeVehicle.bladeOffset;
        audio.playHydraulic();
      } else if (act === 'float' && activeVehicle.type === 'dozer') {
        activeVehicle.floatMode = !activeVehicle.floatMode;
        activeVehicle.autoLevel = false;
        audio.playHydraulic();
      }
      container.focus();
    },
    onResetVehicle() {
      activeVehicle.resetPosition(terrain);
      ui.toast(`${activeVehicle.label} reset to Yard`);
      container.focus();
    },
    onResetSite() {
      clearSavedGame();
      terrain.resetTerrain();
      Object.assign(gameState, makeFreshState());
      applyWeather('sunny');
      ui.updateWeatherButton('sunny');
      for (const v of fleet) {
        v.unlocked = v.id !== 'excavator' && v.id !== 'dirtbike';
        v.discovered = v.id !== 'pickup';
        v.compactorActive = false;
        v.applyUpgrades(gameState.upgrades);
        v.resetPosition(terrain);
        v.loadTonnes = 0;
        v._syncLoadVisual();
        v.root.visible = v.unlocked && v.type !== 'onfoot';
      }
      manualStageId = null;
      coachStep = 0;
      ui.updateCoach(0);
      selectVehicle('dozer');
      ui.toast('Site & campaign reset!');
      container.focus();
    },
    onBuyItem(id) {
      const item = SHOP_ITEMS.find((s) => s.id === id);
      if (!item || gameState.money < item.price) return;

      if (item.kind === 'vehicle') {
        const veh = fleet.find((v) => v.id === id);
        if (!veh || veh.unlocked) return;
        gameState.money -= item.price;
        gameState.boughtMachine = true;
        veh.unlocked = true;
        veh.root.visible = true;
        veh.applyUpgrades(gameState.upgrades);
        veh.resetPosition(terrain);
        audio.playCashChime();
        particles.spawnCelebrationBurst(veh.pos.x, veh.pos.y, veh.pos.z);
        ui.spawnFloatingPopup(`OWNED: ${item.name.toUpperCase()}`, veh.pos, 'money');
        ui.toast(`Purchased ${item.name}! Delivered to Yard`, 'money');
        selectVehicle(veh.id);
      } else if (item.kind === 'structure' && id === 'auto_conveyor') {
        if (gameState.upgrades.auto_conveyor) return;
        gameState.money -= item.price;
        gameState.upgrades.auto_conveyor = true;
        terrain.setConveyorBuilt(true);
        audio.playCashChime();
        particles.spawnCelebrationBurst(
          LANDMARKS.sandConveyor.x,
          terrain.getHeight(LANDMARKS.sandConveyor.x, LANDMARKS.sandConveyor.z) + 2,
          LANDMARKS.sandConveyor.z
        );
        ui.toast('Auto Sand Conveyor built at Sand Pit! Park Hauler under chute for 2× auto-load!', 'money');
      } else {
        if (gameState.upgrades[id]) return;
        gameState.money -= item.price;
        gameState.upgrades[id] = true;
        for (const v of fleet) v.applyUpgrades(gameState.upgrades);
        if (id === 'road_compactor' && (activeVehicle.type === 'dozer' || activeVehicle.type === 'loader')) {
          activeVehicle.toggleCompactor();
        }
        audio.playCashChime();
        ui.toast(`Installed Upgrade: ${item.name}!`, 'money');
      }
      emitStatsUpdate();
      saveGameState(terrain, fleet, activeVehicle, gameState);
      container.focus();
    },
  });

  ui.setSaveAvailable(hasSavedGame());
  ui.updateWeatherButton(gameState.weather);
  ui.updateCameraButton(cameraMode);

  // ==================== KEYBOARD & POINTER CONTROLS (IFRAME-SAFE) ====================
  const PREVENT_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab']);

  window.addEventListener('keydown', (e) => {
    if (!playing) {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        startPlay(hasSavedGame());
      }
      return;
    }

    if (PREVENT_KEYS.has(e.code)) e.preventDefault();
    audio.init();

    if (e.code === 'Escape' && ui.garageOpen) {
      ui.toggleGarage(false);
      return;
    }
    if (e.code === 'Escape' && ui.fullMapOpen) {
      ui.toggleFullMap(false);
      return;
    }

    switch (e.code) {
      case 'KeyW': case 'ArrowUp': input.forward = true; break;
      case 'KeyS': case 'ArrowDown': input.backward = true; break;
      case 'KeyA': case 'ArrowLeft': input.left = true; break;
      case 'KeyD': case 'ArrowRight': input.right = true; break;
      case 'KeyE': input.toolUp = true; break;
      case 'KeyQ': input.toolDown = true; break;
      case 'KeyR': input.actionPrimary = true; break;
      case 'KeyT': input.actionSecondary = true; break;
      case 'KeyG': input.quickLoad = true; break;
      case 'KeyZ': input.turretLeft = true; break;
      case 'KeyX': input.turretRight = true; break;
      case 'ShiftLeft': case 'ShiftRight': input.boost = true; break;
      case 'Digit1': activeVehicle.setRange(0); audio.playHydraulic(); break;
      case 'Digit2': activeVehicle.setRange(1); audio.playHydraulic(); break;
      case 'Digit3': activeVehicle.setRange(2); audio.playHydraulic(); break;
      case 'Digit4': activeVehicle.setRange(3); audio.playHydraulic(); break;
      case 'KeyC': cycleCameraMode(); break;
      case 'KeyU': {
        const open = ui.toggleGarage();
        if (open) {
          if (activeVehicle.type === 'onfoot') selectVehicle('dozer');
          camYawOffset = -0.65;
          ui.renderGarage(activeVehicle, fleet);
        }
        break;
      }
      case 'KeyM': {
        const open = ui.toggleFullMap();
        if (open) {
          const { step } = getActiveStageAndStep();
          ui.renderFullMap(terrain, fleet, activeVehicle, getActiveWaypoint(step), gameState.stuntRings);
        }
        break;
      }
      case 'KeyK': toggleCompactorOnActive(); break;
      case 'KeyL': activeVehicle.toggleLights(); break;
      case 'Space': activeVehicle.toggleBrake(); break;
      case 'KeyJ':
        if (activeVehicle.type === 'dozer') {
          activeVehicle.autoLevel = !activeVehicle.autoLevel;
          activeVehicle.floatMode = false;
          activeVehicle.autoLevelHeight = activeVehicle.pos.y + activeVehicle.bladeOffset;
          audio.playHydraulic();
        }
        break;
      case 'KeyN':
        if (activeVehicle.type === 'dozer') {
          activeVehicle.floatMode = !activeVehicle.floatMode;
          activeVehicle.autoLevel = false;
          audio.playHydraulic();
        }
        break;
      case 'KeyF': handleEnterExitKey(); break;
      case 'Tab': cycleVehicle(); break;
      case 'Backspace':
        activeVehicle.resetPosition(terrain);
        ui.toast(`${activeVehicle.label} reset!`);
        break;
    }
  });

  window.addEventListener('keyup', (e) => {
    switch (e.code) {
      case 'KeyW': case 'ArrowUp': input.forward = false; break;
      case 'KeyS': case 'ArrowDown': input.backward = false; break;
      case 'KeyA': case 'ArrowLeft': input.left = false; break;
      case 'KeyD': case 'ArrowRight': input.right = false; break;
      case 'KeyE': input.toolUp = false; break;
      case 'KeyQ': input.toolDown = false; break;
      case 'KeyR': input.actionPrimary = false; break;
      case 'KeyT': input.actionSecondary = false; break;
      case 'KeyG': input.quickLoad = false; break;
      case 'KeyZ': input.turretLeft = false; break;
      case 'KeyX': input.turretRight = false; break;
      case 'ShiftLeft': case 'ShiftRight': input.boost = false; break;
    }
  });

  window.addEventListener('blur', () => {
    for (const k of Object.keys(input)) {
      input[k] = typeof input[k] === 'number' ? 0 : false;
    }
  });

  // Touch-safe camera orbit on canvas
  canvas.addEventListener('pointerdown', (e) => {
    container.focus();
    if (dragPointerId !== null) return;
    dragPointerId = e.pointerId;
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });
  window.addEventListener('pointerup', (e) => {
    if (e.pointerId === dragPointerId) {
      isDragging = false;
      dragPointerId = null;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging || e.pointerId !== dragPointerId || !playing) return;
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    camYawOffset -= dx * 0.006;
    camPitch = Math.max(0.14, Math.min(1.15, camPitch + dy * 0.005));
  });
  canvas.addEventListener('wheel', (e) => {
    if (!playing) return;
    e.preventDefault();
    if (cameraMode === 'overhead') {
      overheadHeight = Math.max(26, Math.min(95, overheadHeight + e.deltaY * 0.04));
    } else {
      camDist = Math.max(7, Math.min(42, camDist + e.deltaY * 0.014));
    }
  }, { passive: false });

  function handleResize() {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  new ResizeObserver(handleResize).observe(container);
  window.addEventListener('resize', handleResize);
  handleResize();

  function getActiveWaypoint(step) {
    if (step) return step.target(gameState);
    if (gameState.activeContract?.targetLandmark && LANDMARKS[gameState.activeContract.targetLandmark]) {
      return LANDMARKS[gameState.activeContract.targetLandmark];
    }
    return null;
  }

  function updateContextPrompts() {
    const pickup = fleet.find((v) => v.type === 'pickup');
    if (pickup && !pickup.discovered) {
      const d = Math.hypot(activeVehicle.pos.x - pickup.pos.x, activeVehicle.pos.z - pickup.pos.z);
      if (d < 12.0) {
        ui.setPrompt('Hidden Red Pickup! Press [F] to enter (+$300)');
        return;
      }
    }

    if (activeVehicle.type === 'onfoot') {
      for (const v of fleet) {
        if (v.type === 'onfoot' || !v.unlocked) continue;
        if (Math.hypot(v.pos.x - activeVehicle.pos.x, v.pos.z - activeVehicle.pos.z) < 8.5) {
          ui.setPrompt(`Press [F] to enter ${v.label}`);
          return;
        }
      }
    }

    if (activeVehicle.type === 'hauler') {
      const inBay =
        Math.hypot(activeVehicle.pos.x - LANDMARKS.sandBay.x, activeVehicle.pos.z - LANDMARKS.sandBay.z) < LANDMARKS.sandBay.radius + 2.0;
      if (inBay && activeVehicle.loadTonnes > 0.2) {
        ui.setPrompt('Inside Sand Bay! Hold [R] to tip bed & get paid');
        return;
      }
      if (terrain.conveyorBuilt && Math.hypot(activeVehicle.pos.x - LANDMARKS.sandConveyor.x, activeVehicle.pos.z - LANDMARKS.sandConveyor.z) < LANDMARKS.sandConveyor.radius) {
        if (activeVehicle.loadTonnes < activeVehicle.maxLoadTonnes - 0.3) {
          ui.setPrompt('Auto Sand Conveyor loading at 2× speed...');
          return;
        }
      }
      const mat = terrain.getMaterialAt(activeVehicle.pos.x, activeVehicle.pos.z);
      if ((mat === MAT.SAND || mat === MAT.GRAVEL || mat === MAT.AZURITE) && activeVehicle.loadTonnes < activeVehicle.maxLoadTonnes - 0.5) {
        ui.setPrompt(`At ${MAT_INFO[mat].name} pit — use Loader or hold [G] to quick-load`);
        return;
      }
    }

    if (activeVehicle.type === 'loader' && activeVehicle.loadTonnes > 0.2) {
      const hauler = fleet.find((v) => v.type === 'hauler');
      if (hauler && Math.hypot(activeVehicle.pos.x - hauler.pos.x, activeVehicle.pos.z - hauler.pos.z) < 9.0) {
        ui.setPrompt('Near Hauler — hold [T] to dump into Hauler bed');
        return;
      }
    }

    if (terrain.boulder?.onSummit && !gameState.boulderSummit) {
      gameState.boulderSummit = true;
      particles.spawnCelebrationBurst(terrain.boulder.pos.x, terrain.boulder.pos.y, terrain.boulder.pos.z);
    }

    ui.setPrompt('');
  }

  function updateOnboardingCoach(dt) {
    if (coachStep < 0) return;
    if (coachStep === 0) {
      if ((activeVehicle.type === 'dozer' && activeVehicle.bladeOffset < -0.15) || gameState.dirtMoved > 0.25) {
        coachStep = 1;
        ui.updateCoach(1);
      }
    } else if (coachStep === 1) {
      if (gameState.dirtMoved >= 2.2 || gameState.treesFelled >= 1) {
        coachStep = 2;
        coachDoneTimer = 2.6;
        gameState.onboardingDone = true;
        ui.updateCoach(2);
      }
    } else if (coachStep === 2) {
      coachDoneTimer -= dt;
      if (coachDoneTimer <= 0) {
        coachStep = -1;
        ui.updateCoach(-1);
      }
    }
  }

  // ==================== DEBUG & TEST API ====================
  window.__DIRT_TOWN__ = {
    isWebGLInitialized: () => true,
    autoload,
    getState: () => ({
      playing,
      activeVehicle: activeVehicle.id,
      cameraMode,
      fullMapOpen: ui.fullMapOpen,
      garageOpen: ui.garageOpen,
      modConfig: activeVehicle.modConfig,
      gridRes: terrain.res,
      grassTufts: terrain.grassTuftMesh?.count || 0,
      worldSize: terrain.size,
      money: gameState.money,
      sandHauled: gameState.sandHauled,
      dirtMoved: gameState.dirtMoved,
      treesFelled: gameState.treesFelled,
      swampWaterLevel: +terrain.swampWaterLevel.toFixed(2),
      swampDrained: gameState.swampDrained,
      conveyorBuilt: terrain.conveyorBuilt,
      completedStages: [...gameState.completedStages],
      contractsDone: gameState.contractsDone,
      activeContract: gameState.activeContract,
      stuntRings: [...gameState.stuntRings],
      upgrades: { ...gameState.upgrades },
      coachStep,
      hasSave: hasSavedGame(),
      touchEnabled: ui.touchEnabled,
      pos: { x: +activeVehicle.pos.x.toFixed(2), y: +activeVehicle.pos.y.toFixed(2), z: +activeVehicle.pos.z.toFixed(2) },
    }),
    selectVehicle,
    cycleCameraMode,
    toggleFullMap: (v) => {
      const open = ui.toggleFullMap(v);
      if (open) {
        const { step } = getActiveStageAndStep();
        ui.renderFullMap(terrain, fleet, activeVehicle, getActiveWaypoint(step), gameState.stuntRings);
      }
      return open;
    },
    setTouch: (v) => ui.setTouchEnabled(v),
    saveNow: () => saveGameState(terrain, fleet, activeVehicle, gameState),
    terrain,
    fleet,
    gameState,
  };

  // ==================== MAIN ANIMATION LOOP ====================
  const clock = new THREE.Clock();
  let elapsed = 0;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    elapsed += dt;

    for (const v of fleet) {
      if (!v.unlocked) continue;
      v.update(
        dt,
        input,
        playing && v === activeVehicle && !ui.fullMapOpen,
        terrain,
        particles,
        audio,
        fleet,
        vehicleCallbacks,
        gameState.weather
      );
    }

    terrain.update(dt, elapsed);
    particles.update(dt, terrain);

    // Interactive Mire Swamp Drainage Physics Check
    const swampRes = terrain.checkSwampDrainage(dt, particles);
    gameState.swampDrainPct = terrain.getSwampDrainPct();
    if (swampRes.justDrained) {
      gameState.swampDrained = true;
      audio.playCashChime();
      const sx = LANDMARKS.swampBasin.x;
      const sz = LANDMARKS.swampBasin.z;
      const sy = terrain.getHeight(sx, sz) + 1.2;
      particles.spawnCelebrationBurst(sx, sy, sz);
      ui.spawnFloatingPopup('SWAMP DRAINED! AZURITE EXPOSED!', new THREE.Vector3(sx, sy, sz), 'ore');
      ui.toast('MIRE SWAMP DRAINED! Sunken Azurite & Gold Deposit exposed!', 'money');
      emitStatsUpdate();
    }

    // Animate rain drops around player when raining
    if (rainPoints.visible) {
      const arr = rainGeo.attributes.position.array;
      const cx = playing ? activeVehicle.pos.x : LANDMARKS.yard.x;
      const cz = playing ? activeVehicle.pos.z : LANDMARKS.yard.z;
      for (let i = 0; i < RAIN_COUNT; i++) {
        arr[i * 3 + 1] -= 28 * dt;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3] = cx + (Math.random() - 0.5) * 70;
          arr[i * 3 + 1] = 22 + Math.random() * 8;
          arr[i * 3 + 2] = cz + (Math.random() - 0.5) * 70;
        }
      }
      rainGeo.attributes.position.needsUpdate = true;
    }

    if (!playing) {
      const a = elapsed * 0.12;
      camera.position.set(
        LANDMARKS.yard.x + Math.cos(a) * 52,
        26 + Math.sin(elapsed * 0.3) * 3,
        LANDMARKS.yard.z + Math.sin(a) * 52
      );
      camera.lookAt(LANDMARKS.yard.x + 18, 3.5, LANDMARKS.yard.z - 4);
      guideArrow.visible = false;
      terrain.setWaypoint(0, 0, false);
    } else {
      checkCampaignAndContracts();
      flushPopupBatches(dt);
      updateOnboardingCoach(dt);

      // Auto-save every 12 seconds during browser idle time to avoid INP spikes on mobile
      autoSaveTimer += dt;
      if (autoSaveTimer >= 12) {
        autoSaveTimer = 0;
        const runIdleSave = () => saveGameState(terrain, fleet, activeVehicle, gameState);
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(runIdleSave, { timeout: 2500 });
        } else {
          setTimeout(runIdleSave, 60);
        }
      }

      // Emit host telemetry stats every 5 seconds
      statsTelemetryTimer += dt;
      if (statsTelemetryTimer >= 5) {
        statsTelemetryTimer = 0;
        emitStatsUpdate();
      }

      // Active mission or endless contract waypoint beacon + 3D directional arrow
      const { stage, step } = getActiveStageAndStep();
      const wp = getActiveWaypoint(step);
      const cProg = gameState.activeContract ? getContractProgress(gameState.activeContract, gameState) : null;
      if (wp) {
        terrain.setWaypoint(wp.x, wp.z, true);
        const dist = Math.hypot(wp.x - activeVehicle.pos.x, wp.z - activeVehicle.pos.z);
        guideArrow.visible = dist > 6.5 && cameraMode !== 'cab';
        guideArrow.position.set(activeVehicle.pos.x, activeVehicle.pos.y + 4.8 + Math.sin(elapsed * 4) * 0.22, activeVehicle.pos.z);
        guideArrow.rotation.y = Math.atan2(wp.x - activeVehicle.pos.x, wp.z - activeVehicle.pos.z);
        ui.renderGuideBanner(stage, step, dist, activeVehicle, fleet, gameState.activeContract, cProg);
      } else {
        terrain.setWaypoint(0, 0, false);
        guideArrow.visible = false;
        ui.renderGuideBanner(null, null, 0, activeVehicle, fleet, gameState.activeContract, cProg);
      }

      // 3 Camera Modes: Chase | Cab (1st-person) | Overhead
      const targetPos = activeVehicle.pos;
      const desiredFov = cameraMode === 'cab' ? 66 : cameraMode === 'overhead' ? 48 : 55;
      if (Math.abs(camera.fov - desiredFov) > 0.2) {
        camera.fov += (desiredFov - camera.fov) * Math.min(1, dt * 8);
        camera.updateProjectionMatrix();
      }

      if (cameraMode === 'cab') {
        activeVehicle.root.updateMatrixWorld(true);
        const pose = activeVehicle.getCabCameraPose();
        tmpEyeWorld.copy(pose.eye);
        tmpLookWorld.copy(pose.look);
        pose.node.localToWorld(tmpEyeWorld);
        pose.node.localToWorld(tmpLookWorld);
        camera.position.copy(tmpEyeWorld);
        camera.lookAt(tmpLookWorld);
      } else if (cameraMode === 'overhead') {
        camTarget.lerp(new THREE.Vector3(targetPos.x, targetPos.y + 1.0, targetPos.z), Math.min(1, dt * 7));
        const desiredCamPos = new THREE.Vector3(
          camTarget.x,
          camTarget.y + overheadHeight,
          camTarget.z + overheadHeight * 0.22
        );
        camera.position.lerp(desiredCamPos, Math.min(1, dt * 8));
        camera.lookAt(camTarget);
      } else {
        const desiredYaw = activeVehicle.yaw + Math.PI + camYawOffset;
        camTarget.lerp(new THREE.Vector3(targetPos.x, targetPos.y + 2.3, targetPos.z), Math.min(1, dt * 8));
        const horiz = Math.cos(camPitch) * camDist;
        const desiredCamPos = new THREE.Vector3(
          camTarget.x + Math.sin(desiredYaw) * horiz,
          camTarget.y + Math.sin(camPitch) * camDist + 1.5,
          camTarget.z + Math.cos(desiredYaw) * horiz
        );
        const camGround = terrain.getHeight(desiredCamPos.x, desiredCamPos.z) + 1.2;
        if (desiredCamPos.y < camGround) desiredCamPos.y = camGround;
        camera.position.lerp(desiredCamPos, Math.min(1, dt * 9));
        camera.lookAt(camTarget);
      }

      sunLight.position.set(targetPos.x + 48, 78, targetPos.z + 36);
      sunLight.target.position.copy(targetPos);
      sunLight.target.updateMatrixWorld();

      ui.renderFleetBar(fleet, activeVehicle);
      ui.renderMachineCard(activeVehicle);
      ui.renderCampaignCard(gameState, fleet, stage?.id || null);
      ui.renderTouchActions(activeVehicle);
      ui.renderMinimap(terrain, fleet, activeVehicle, wp, gameState.stuntRings);
      if (ui.garageOpen) {
        ui.renderGarage(activeVehicle, fleet);
      }

      if (ui.fullMapOpen) {
        fullMapFrame++;
        if (fullMapFrame % 5 === 0) {
          ui.renderFullMap(terrain, fleet, activeVehicle, wp, gameState.stuntRings);
        }
      }

      ui.updateFloatingPopups(dt, camera, container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
      updateContextPrompts();
    }

    renderer.render(scene, camera);
  }

  if (autoload) {
    emitIframeEvent('ready', { autoload: true, webglInitialized: true });
  }
  animate();

  _bootedInstance = { startPlay, toggleGarage: (f) => ui.toggleGarage(f), applyWorkshopPreset };
  return _bootedInstance;
}
