import * as THREE from 'three';
import {
  MAT,
  MAT_INFO,
  LANDMARKS,
  WATER_LEVEL,
  riverCenterX,
  riverHalfWidth,
  DEFAULT_MOD_CONFIG,
  normalizeModConfig,
} from './constants.js';
import {
  toonMat,
  addInkOutline,
  createOutlinedBox,
  createOutlinedCyl,
} from './toon.js';

const CAT_YELLOW = 0xf4be16;
const CAT_YELLOW_DARK = 0xdba30c;
const STEEL_DARK = 0x2f343a;
const STEEL_MID = 0x596068;
const CAB_GLASS = 0x1e324a;
const TIRE_BLACK = 0x25282c;
const BEACON_ORANGE = 0xff6e1a;
const PICKUP_RED = 0xd62d26;

function makeWheel(radius, width, hubColor = CAT_YELLOW) {
  const g = new THREE.Group();
  const tire = createOutlinedCyl(radius, radius, width, 12, TIRE_BLACK);
  tire.rotation.z = Math.PI / 2;
  g.add(tire);
  const hub = createOutlinedCyl(radius * 0.52, radius * 0.52, width + 0.06, 8, hubColor);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  // Lug bar across hub so rolling rotation is clearly visible!
  const lug = createOutlinedBox(width + 0.09, radius * 0.85, radius * 0.22, STEEL_DARK);
  g.add(lug);
  return g;
}

function makeTrackTreadTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#25292e';
  ctx.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 16) {
    ctx.fillStyle = '#474f59';
    ctx.fillRect(4, y + 2, 56, 7);
    ctx.fillStyle = '#14171a';
    ctx.fillRect(4, y + 9, 56, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3.2);
  return tex;
}

function makeAnimatedTrack(width, height, length) {
  const group = new THREE.Group();
  const tex = makeTrackTreadTexture();
  const sideMat = toonMat(STEEL_DARK);
  const treadMat = new THREE.MeshLambertMaterial({ map: tex });
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, length),
    [sideMat, sideMat, treadMat, treadMat, treadMat, treadMat]
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  addInkOutline(mesh, { edgeThreshold: 24 });
  group.add(mesh);

  // Moving grouser cleat bars along top & bottom surfaces for crisp visual feedback
  const cleats = [];
  const cleatGeo = new THREE.BoxGeometry(width + 0.05, 0.07, 0.14);
  const cleatMat = toonMat(0x191c20);
  const numCleats = 7;
  for (let i = 0; i < numCleats; i++) {
    const topCleat = new THREE.Mesh(cleatGeo, cleatMat);
    topCleat.position.set(0, height * 0.5 + 0.02, 0);
    group.add(topCleat);
    cleats.push({ mesh: topCleat, idx: i, total: numCleats, length: length * 0.92 });
  }

  return { group, tex, cleats, phase: 0 };
}

function makeHeadlights(parent, y, z, halfSpread) {
  const lights = [];
  for (const side of [-1, 1]) {
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.22, 0.14),
      new THREE.MeshBasicMaterial({ color: 0xfff4c2 })
    );
    lamp.position.set(side * halfSpread, y, z);
    parent.add(lamp);
    lights.push(lamp);
  }
  const spot = new THREE.SpotLight(0xfff1c4, 0, 32, Math.PI / 4, 0.5, 1.2);
  spot.position.set(0, y + 0.2, z + 0.2);
  const target = new THREE.Object3D();
  target.position.set(0, y - 1.4, z + 14);
  parent.add(spot);
  parent.add(target);
  spot.target = target;
  return { lamps: lights, spot };
}

function makeBeacon(parent, x, y, z) {
  const b = createOutlinedCyl(0.14, 0.16, 0.28, 8, BEACON_ORANGE);
  b.position.set(x, y, z);
  parent.add(b);
  return b;
}

function makeCompactorRoller(width = 2.65, zOffset = -2.45) {
  const g = new THREE.Group();
  g.position.set(0, 0.62, zOffset);

  const armL = createOutlinedBox(0.18, 0.22, 1.15, CAT_YELLOW_DARK);
  armL.position.set(-width * 0.5 - 0.12, 0.15, zOffset < 0 ? 0.55 : -0.55);
  g.add(armL);
  const armR = createOutlinedBox(0.18, 0.22, 1.15, CAT_YELLOW_DARK);
  armR.position.set(width * 0.5 + 0.12, 0.15, zOffset < 0 ? 0.55 : -0.55);
  g.add(armR);

  const drum = createOutlinedCyl(0.56, 0.56, width, 14, 0x4b5563);
  drum.rotation.z = Math.PI / 2;
  g.add(drum);
  const stripe = createOutlinedCyl(0.58, 0.58, 0.34, 14, CAT_YELLOW);
  stripe.rotation.z = Math.PI / 2;
  drum.add(stripe);

  g.visible = false;
  return { group: g, drum };
}

export class Vehicle {
  constructor(config, scene) {
    this.id = config.id;
    this.type = config.type;
    this.label = config.label;
    this.unlocked = config.unlocked !== false;
    this.discovered = config.discovered !== false;

    this.pos = new THREE.Vector3(config.x, 3, config.z);
    this.vel = new THREE.Vector3();
    this.yaw = config.yaw || 0;
    this.speed = 0;
    this.steerAngle = 0;
    this.verticalVel = 0;
    this.grounded = true;
    this.airTime = 0;

    // Machine specs
    this.ranges = config.ranges || [3.8, 6.8, 10.2, 14.0];
    this.rangeIndex = config.defaultRange ?? 2; // 0..3 -> displayed as 1..4
    this.accel = config.accel || 13;
    this.turnRate = config.turnRate || 1.75;
    this.weight = config.weight || 1.2;
    this.radius = config.radius || 2.1;
    this.wheelBase = config.wheelBase || 2.6;

    this.lightsOn = false;
    this.brakeSet = false;

    // Attachment state
    this.toolName = config.toolName || 'none';
    this.bladeOffset = 0.0;        // Dozer: -0.55 .. +1.2 relative to ground
    this.autoLevel = false;
    this.autoLevelHeight = 2.4;
    this.floatMode = false;
    this.dozerLoad = 0.0;          // 0..1 pushed-dirt resistance feel

    this.boomLift = 0.25;          // Loader/Excavator: 0..1
    this.bucketTilt = 0.0;         // -1 (scoop) .. +1 (dump)
    this.turretYaw = 0.0;          // Excavator upper swing
    this.stickAngle = 0.0;         // Excavator multi-segment dipper stick angle
    this.bucketCurl = 0.0;         // Excavator curling bucket angle
    this.digPhase = 0.0;           // Excavator smooth hydraulic dig cycle

    this.bedTilt = 0.0;            // Hauler dump bed 0..1
    this.loadTonnes = 0.0;
    this.maxLoadTonnes = config.maxLoadTonnes || 0;
    this.loadMaterial = MAT.SAND;

    // Road Compactor upgrade state (Dozer & Loader)
    this.compactorOwned = false;
    this.compactorActive = false;
    this.compactorRoller = null;

    // Jump & Boost state
    this.jumpStartedSide = 0;
    this.jumpStartX = 0;
    this.jumpStartZ = 0;
    this.crossedRiverAirborne = false;
    this.boostEnergy = 1.0; // 0..1 rechargeable turbo!
    this.baseMaxLoadTonnes = config.maxLoadTonnes || 0;
    this.speedMultiplier = 1.0;

    // Workshop Mod Garage state (v1.3.0)
    this.modConfig = { ...DEFAULT_MOD_CONFIG };
    this.modTorqueMult = 1.0;
    this.chassisLiftY = 0;
    this._cachedUpgrades = {};
    this.paintTargets = [];
    this.stockToolMeshes = [];
    this.modAttach = null;

    // Visual Three.js hierarchy
    this.root = new THREE.Group();
    this.tiltGroup = new THREE.Group();
    this.root.add(this.tiltGroup);
    this.wheels = [];
    this.frontWheelPivots = [];
    this.tracks = []; // [{ group, tex, cleats, phase, side }]
    this.headlights = null;
    this.beacon = null;
    this.loadMesh = null;
    this.bladeGroup = null;
    this.boomGroup = null;
    this.stickGroup = null;
    this.bucketGroup = null;
    this.bedGroup = null;
    this.turretGroup = null;

    this._buildMesh();
    this._collectPaintTargets();
    this._buildModAttachments();
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
    scene.add(this.root);

    this.spawnPos = new THREE.Vector3(config.x, 3, config.z);
    this.spawnYaw = config.yaw || 0;
  }

  _buildMesh() {
    const g = this.tiltGroup;
    if (this.type === 'dozer') this._buildDozer(g);
    else if (this.type === 'loader') this._buildLoader(g);
    else if (this.type === 'hauler') this._buildHauler(g);
    else if (this.type === 'excavator') this._buildExcavator(g);
    else if (this.type === 'pickup') this._buildPickup(g);
    else if (this.type === 'dirtbike') this._buildDirtBike(g);
    else if (this.type === 'onfoot') this._buildOperator(g);
  }

  _buildDozer(g) {
    // Twin heavy animated tracks with scrolling treads & cleats
    for (const side of [-1, 1]) {
      const tr = makeAnimatedTrack(0.75, 0.95, 3.8);
      tr.group.position.set(side * 1.15, 0.48, 0);
      tr.side = side;
      g.add(tr.group);
      this.tracks.push(tr);

      const rail = createOutlinedBox(0.82, 0.32, 3.2, CAT_YELLOW_DARK);
      rail.position.set(side * 1.15, 0.5, 0);
      g.add(rail);
    }
    // Engine hood + dark radiator grille
    const hood = createOutlinedBox(1.55, 1.35, 2.2, CAT_YELLOW);
    hood.position.set(0, 1.32, 0.65);
    g.add(hood);
    const grille = createOutlinedBox(1.32, 1.1, 0.14, STEEL_DARK);
    grille.position.set(0, 1.32, 1.76);
    g.add(grille);

    // Exhaust stack
    const exhaust = createOutlinedCyl(0.09, 0.11, 1.1, 7, STEEL_DARK);
    exhaust.position.set(-0.52, 2.3, 1.15);
    g.add(exhaust);

    // Cab with dark navy glass
    const cabBase = createOutlinedBox(1.75, 0.85, 1.55, CAT_YELLOW);
    cabBase.position.set(0, 1.35, -0.85);
    g.add(cabBase);
    const cabGlass = createOutlinedBox(1.62, 0.95, 1.42, CAB_GLASS);
    cabGlass.position.set(0, 2.2, -0.85);
    g.add(cabGlass);
    const roof = createOutlinedBox(1.82, 0.18, 1.65, CAT_YELLOW);
    roof.position.set(0, 2.74, -0.85);
    g.add(roof);

    this.beacon = makeBeacon(g, 0.55, 2.95, -0.85);
    this.headlights = makeHeadlights(g, 1.7, 1.76, 0.58);

    // Optional Rear Road Compactor Roller (visible when upgraded & toggled ON!)
    this.compactorRoller = makeCompactorRoller(2.75, -2.55);
    g.add(this.compactorRoller.group);

    // Hydraulic Dozer Blade Group
    this.bladeGroup = new THREE.Group();
    this.bladeGroup.position.set(0, 0.55, 1.9);
    const armL = createOutlinedBox(0.24, 0.24, 2.1, CAT_YELLOW_DARK);
    armL.position.set(-1.35, 0, -0.75);
    this.bladeGroup.add(armL);
    const armR = createOutlinedBox(0.24, 0.24, 2.1, CAT_YELLOW_DARK);
    armR.position.set(1.35, 0, -0.75);
    this.bladeGroup.add(armR);

    const blade = createOutlinedBox(3.6, 1.15, 0.34, CAT_YELLOW);
    blade.position.set(0, 0.3, 0.55);
    blade.rotation.x = 0.18;
    this.bladeGroup.add(blade);
    const cuttingEdge = createOutlinedBox(3.66, 0.24, 0.38, STEEL_DARK);
    cuttingEdge.position.set(0, -0.22, 0.62);
    this.bladeGroup.add(cuttingEdge);
    this.stockToolMeshes.push(blade, cuttingEdge);

    // Dynamic pushed dirt wave mesh in front of blade
    const waveGeo = new THREE.DodecahedronGeometry(0.95, 1);
    const waveMat = toonMat(0xb56a3a);
    this.bladeDirtWave = new THREE.Mesh(waveGeo, waveMat);
    this.bladeDirtWave.scale.set(1.7, 0.01, 0.7);
    this.bladeDirtWave.position.set(0, 0.05, 1.15);
    this.bladeDirtWave.visible = false;
    this.bladeGroup.add(this.bladeDirtWave);

    g.add(this.bladeGroup);
  }

  _buildLoader(g) {
    // 4 Oversized Wheel Loader Tires with steerable front wheel pivots
    const wPos = [
      [-1.3, 0.85, 1.35, true],
      [1.3, 0.85, 1.35, true],
      [-1.3, 0.85, -1.45, false],
      [1.3, 0.85, -1.45, false],
    ];
    for (const [x, y, z, isFront] of wPos) {
      const w = makeWheel(0.85, 0.62, CAT_YELLOW_DARK);
      if (isFront) {
        const pivot = new THREE.Group();
        pivot.position.set(x, y, z);
        pivot.add(w);
        g.add(pivot);
        this.frontWheelPivots.push(pivot);
      } else {
        w.position.set(x, y, z);
        g.add(w);
      }
      this.wheels.push(w);
    }

    // Rear engine block + counterweight
    const body = createOutlinedBox(1.85, 1.35, 2.6, CAT_YELLOW);
    body.position.set(0, 1.48, -1.15);
    g.add(body);
    const bumper = createOutlinedBox(2.0, 0.55, 0.6, CAT_YELLOW_DARK);
    bumper.position.set(0, 1.05, -2.55);
    g.add(bumper);
    const exhaust = createOutlinedCyl(0.08, 0.09, 0.9, 7, STEEL_DARK);
    exhaust.position.set(-0.55, 2.4, -1.6);
    g.add(exhaust);

    // Front chassis frame
    const frontFrame = createOutlinedBox(1.45, 0.85, 1.75, STEEL_DARK);
    frontFrame.position.set(0, 1.15, 0.9);
    g.add(frontFrame);

    // Elevated Cab
    const cabGlass = createOutlinedBox(1.48, 1.05, 1.35, CAB_GLASS);
    cabGlass.position.set(0, 2.6, 0.05);
    g.add(cabGlass);
    const roof = createOutlinedBox(1.62, 0.16, 1.5, CAT_YELLOW);
    roof.position.set(0, 3.18, 0.05);
    g.add(roof);

    this.beacon = makeBeacon(g, 0, 3.38, 0.05);
    this.headlights = makeHeadlights(g, 1.6, 1.7, 0.6);

    // Optional Rear Road Compactor Roller
    this.compactorRoller = makeCompactorRoller(2.5, -3.1);
    g.add(this.compactorRoller.group);

    // Pivoting Front Lift Boom & Bucket
    this.boomGroup = new THREE.Group();
    this.boomGroup.position.set(0, 1.65, 1.15);
    for (const side of [-0.72, 0.72]) {
      const arm = createOutlinedBox(0.22, 0.26, 2.35, STEEL_DARK);
      arm.position.set(side, -0.25, 1.1);
      arm.rotation.x = 0.25;
      this.boomGroup.add(arm);
    }

    this.bucketGroup = new THREE.Group();
    this.bucketGroup.position.set(0, -0.58, 2.25);

    const bBack = createOutlinedBox(2.85, 1.1, 0.22, STEEL_MID);
    bBack.position.set(0, 0.35, 0);
    this.bucketGroup.add(bBack);
    const bBottom = createOutlinedBox(2.85, 0.18, 1.25, STEEL_MID);
    bBottom.position.set(0, -0.15, 0.56);
    this.bucketGroup.add(bBottom);
    const bSideL = createOutlinedBox(0.16, 0.95, 1.15, STEEL_DARK);
    bSideL.position.set(-1.38, 0.3, 0.5);
    this.bucketGroup.add(bSideL);
    const bSideR = createOutlinedBox(0.16, 0.95, 1.15, STEEL_DARK);
    bSideR.position.set(1.38, 0.3, 0.5);
    this.bucketGroup.add(bSideR);
    this.stockToolMeshes.push(bBack, bBottom, bSideL, bSideR);

    // Dynamic 3D material pile inside the bucket
    const loadGeo = new THREE.DodecahedronGeometry(0.72, 1);
    this.loadMesh = new THREE.Mesh(loadGeo, toonMat(0xe6c275));
    this.loadMesh.scale.set(1.75, 0.75, 0.85);
    this.loadMesh.position.set(0, 0.35, 0.55);
    this.loadMesh.visible = false;
    this.bucketGroup.add(this.loadMesh);

    this.boomGroup.add(this.bucketGroup);
    g.add(this.boomGroup);
  }

  _buildHauler(g) {
    // 6x6 Articulated Dump Truck with steerable front axle
    const wPos = [
      [-1.35, 0.82, 2.2, true],
      [1.35, 0.82, 2.2, true],
      [-1.35, 0.82, -0.55, false],
      [1.35, 0.82, -0.55, false],
      [-1.35, 0.82, -2.35, false],
      [1.35, 0.82, -2.35, false],
    ];
    for (const [x, y, z, isFront] of wPos) {
      const w = makeWheel(0.82, 0.56, STEEL_MID);
      if (isFront) {
        const pivot = new THREE.Group();
        pivot.position.set(x, y, z);
        pivot.add(w);
        g.add(pivot);
        this.frontWheelPivots.push(pivot);
      } else {
        w.position.set(x, y, z);
        g.add(w);
      }
      this.wheels.push(w);
    }

    // Chassis frame
    const chassis = createOutlinedBox(1.5, 0.55, 6.1, STEEL_DARK);
    chassis.position.set(0, 0.95, -0.15);
    g.add(chassis);

    // Front Nose & Cab
    const nose = createOutlinedBox(1.8, 1.1, 1.45, CAT_YELLOW);
    nose.position.set(0, 1.65, 2.75);
    g.add(nose);
    const grille = createOutlinedBox(1.55, 0.85, 0.12, STEEL_DARK);
    grille.position.set(0, 1.65, 3.48);
    g.add(grille);

    const cabBase = createOutlinedBox(1.85, 0.75, 1.4, CAT_YELLOW);
    cabBase.position.set(0, 1.7, 1.45);
    g.add(cabBase);
    const cabGlass = createOutlinedBox(1.72, 0.92, 1.25, CAB_GLASS);
    cabGlass.position.set(0, 2.5, 1.45);
    g.add(cabGlass);
    const cabRoof = createOutlinedBox(1.9, 0.16, 1.42, CAT_YELLOW);
    cabRoof.position.set(0, 3.02, 1.45);
    g.add(cabRoof);

    this.beacon = makeBeacon(g, 0.6, 3.22, 1.45);
    this.headlights = makeHeadlights(g, 1.45, 3.48, 0.65);

    // Tilting Ribbed Yellow Dump Bed (pivots at rear axle)
    this.bedGroup = new THREE.Group();
    this.bedGroup.position.set(0, 1.28, -2.9);

    const bedFloor = createOutlinedBox(2.75, 0.25, 4.15, CAT_YELLOW_DARK);
    bedFloor.position.set(0, 0.12, 1.85);
    this.bedGroup.add(bedFloor);

    const sideL = createOutlinedBox(0.22, 1.25, 4.2, CAT_YELLOW);
    sideL.position.set(-1.32, 0.78, 1.85);
    this.bedGroup.add(sideL);
    const sideR = createOutlinedBox(0.22, 1.25, 4.2, CAT_YELLOW);
    sideR.position.set(1.32, 0.78, 1.85);
    this.bedGroup.add(sideR);
    const frontWall = createOutlinedBox(2.8, 1.42, 0.25, CAT_YELLOW);
    frontWall.position.set(0, 0.88, 3.85);
    this.bedGroup.add(frontWall);
    const tailGate = createOutlinedBox(2.7, 0.75, 0.18, CAT_YELLOW_DARK);
    tailGate.position.set(0, 0.55, -0.18);
    this.bedGroup.add(tailGate);

    // Dynamic 3D Sculpted Cargo Heap filling the full dump bed
    const cargoGeo = new THREE.BoxGeometry(2.35, 0.95, 3.65, 6, 3, 8);
    const cPos = cargoGeo.attributes.position;
    for (let i = 0; i < cPos.count; i++) {
      const vx = cPos.getX(i);
      const vy = cPos.getY(i);
      const vz = cPos.getZ(i);
      if (vy > 0) {
        const edgeX = 1 - Math.pow(Math.abs(vx) / 1.18, 2);
        const edgeZ = 1 - Math.pow(Math.abs(vz) / 1.83, 2);
        const dome = Math.max(0.15, edgeX * edgeZ) * 0.55;
        const lump = Math.sin(vx * 5.2 + vz * 3.7) * 0.12 + Math.cos(vz * 4.5 - vx * 3.1) * 0.1;
        cPos.setY(i, 0.25 + dome + lump);
      } else {
        cPos.setY(i, -0.2);
      }
    }
    cargoGeo.computeVertexNormals();
    this.loadMesh = new THREE.Mesh(cargoGeo, toonMat(0xe6c275));
    this.loadMesh.position.set(0, 0.55, 1.85);
    this.loadMesh.visible = false;
    addInkOutline(this.loadMesh, { edgeThreshold: 22 });
    this.bedGroup.add(this.loadMesh);

    g.add(this.bedGroup);
  }

  _buildExcavator(g) {
    // Animated Tracked Undercarriage
    for (const side of [-1, 1]) {
      const tr = makeAnimatedTrack(0.72, 0.85, 3.7);
      tr.group.position.set(side * 1.15, 0.44, 0);
      tr.side = side;
      g.add(tr.group);
      this.tracks.push(tr);
    }
    const base = createOutlinedBox(1.8, 0.42, 2.2, STEEL_MID);
    base.position.set(0, 0.85, 0);
    g.add(base);

    // 360° Rotating Upper House
    this.turretGroup = new THREE.Group();
    this.turretGroup.position.set(0, 1.06, 0);

    const house = createOutlinedBox(2.2, 1.15, 2.7, STEEL_DARK);
    house.position.set(0, 0.58, -0.45);
    this.turretGroup.add(house);
    const yellowTrim = createOutlinedBox(2.26, 0.55, 2.1, CAT_YELLOW);
    yellowTrim.position.set(0, 0.42, -0.35);
    this.turretGroup.add(yellowTrim);

    // Side operator cab
    const cab = createOutlinedBox(1.05, 1.45, 1.45, CAT_YELLOW);
    cab.position.set(-0.68, 0.92, 0.42);
    this.turretGroup.add(cab);
    const glass = createOutlinedBox(0.95, 0.92, 1.32, CAB_GLASS);
    glass.position.set(-0.68, 1.1, 0.5);
    this.turretGroup.add(glass);
    this.beacon = makeBeacon(this.turretGroup, -0.68, 1.78, 0.35);
    this.headlights = makeHeadlights(this.turretGroup, 0.85, 1.2, 0.45);

    // Multi-Segment Articulated Boom -> Stick -> Curling Digging Bucket!
    this.boomGroup = new THREE.Group();
    this.boomGroup.position.set(0.38, 0.95, 0.72);

    const boom = createOutlinedBox(0.42, 0.5, 3.15, CAT_YELLOW);
    boom.position.set(0, 0.85, 1.32);
    boom.rotation.x = -0.56;
    this.boomGroup.add(boom);

    const boomPiston = createOutlinedCyl(0.09, 0.09, 1.65, 6, 0xd1d5db);
    boomPiston.position.set(0, 0.35, 0.95);
    boomPiston.rotation.x = 0.85;
    this.boomGroup.add(boomPiston);

    // Segment 2: Articulated Dipper Stick pivoted at tip of Boom
    this.stickGroup = new THREE.Group();
    this.stickGroup.position.set(0, 1.68, 2.62);

    const stick = createOutlinedBox(0.32, 2.45, 0.36, STEEL_MID);
    stick.position.set(0, -1.05, 0.48);
    stick.rotation.x = -0.38;
    this.stickGroup.add(stick);

    const stickPiston = createOutlinedCyl(0.075, 0.075, 1.3, 6, 0xd1d5db);
    stickPiston.position.set(0, 0.3, -0.55);
    stickPiston.rotation.x = 1.2;
    this.stickGroup.add(stickPiston);

    // Segment 3: Curling Bucket pivoted at tip of Stick
    this.bucketGroup = new THREE.Group();
    this.bucketGroup.position.set(0, -2.08, 0.95);

    const scoopBack = createOutlinedBox(1.48, 0.82, 0.22, STEEL_DARK);
    scoopBack.position.set(0, -0.35, 0.25);
    this.bucketGroup.add(scoopBack);
    const scoopBottom = createOutlinedBox(1.48, 0.2, 0.95, STEEL_DARK);
    scoopBottom.position.set(0, -0.72, -0.15);
    this.bucketGroup.add(scoopBottom);
    const scoopSideL = createOutlinedBox(0.16, 0.78, 0.9, STEEL_MID);
    scoopSideL.position.set(-0.68, -0.38, -0.12);
    this.bucketGroup.add(scoopSideL);
    const scoopSideR = createOutlinedBox(0.16, 0.78, 0.9, STEEL_MID);
    scoopSideR.position.set(0.68, -0.38, -0.12);
    this.bucketGroup.add(scoopSideR);
    // Steel digging teeth on bucket lip
    for (const tx of [-0.46, 0, 0.46]) {
      const tooth = createOutlinedBox(0.14, 0.14, 0.34, 0xe5e7eb);
      tooth.position.set(tx, -0.74, -0.72);
      this.bucketGroup.add(tooth);
    }

    const loadGeo = new THREE.DodecahedronGeometry(0.56, 1);
    this.loadMesh = new THREE.Mesh(loadGeo, toonMat(0xe6c275));
    this.loadMesh.scale.set(1.15, 0.7, 0.85);
    this.loadMesh.position.set(0, -0.32, -0.18);
    this.loadMesh.visible = false;
    this.bucketGroup.add(this.loadMesh);

    this.stickGroup.add(this.bucketGroup);
    this.boomGroup.add(this.stickGroup);
    this.turretGroup.add(this.boomGroup);
    g.add(this.turretGroup);
  }

  _buildPickup(g) {
    // Iconic Hidden Red Pickup Truck with steerable front wheels
    const wPos = [
      [-1.02, 0.48, 1.45, true],
      [1.02, 0.48, 1.45, true],
      [-1.02, 0.48, -1.4, false],
      [1.02, 0.48, -1.4, false],
    ];
    for (const [x, y, z, isFront] of wPos) {
      const w = makeWheel(0.48, 0.34, 0xd4dae0);
      if (isFront) {
        const pivot = new THREE.Group();
        pivot.position.set(x, y, z);
        pivot.add(w);
        g.add(pivot);
        this.frontWheelPivots.push(pivot);
      } else {
        w.position.set(x, y, z);
        g.add(w);
      }
      this.wheels.push(w);
    }

    const body = createOutlinedBox(1.92, 0.72, 4.4, PICKUP_RED);
    body.position.set(0, 0.96, 0.05);
    g.add(body);
    const bedLiner = createOutlinedBox(1.66, 0.2, 1.85, STEEL_DARK);
    bedLiner.position.set(0, 1.26, -1.12);
    g.add(bedLiner);

    const cab = createOutlinedBox(1.78, 0.78, 1.55, PICKUP_RED);
    cab.position.set(0, 1.66, 0.32);
    g.add(cab);
    const windshield = createOutlinedBox(1.68, 0.62, 1.38, CAB_GLASS);
    windshield.position.set(0, 1.68, 0.38);
    g.add(windshield);

    const bumperF = createOutlinedBox(1.98, 0.28, 0.24, STEEL_DARK);
    bumperF.position.set(0, 0.7, 2.28);
    g.add(bumperF);

    this.headlights = makeHeadlights(g, 1.05, 2.25, 0.68);
  }

  _buildDirtBike(g) {
    // Yellow Motocross Dirt Bike + steerable front fork & handlebars!
    const forkPivot = new THREE.Group();
    forkPivot.position.set(0, 0.42, 0.82);

    const wf = makeWheel(0.42, 0.16, 0xd4dae0);
    forkPivot.add(wf);
    this.wheels.push(wf);

    const fork = createOutlinedBox(0.14, 0.92, 0.12, 0xd4dae0);
    fork.position.set(0, 0.48, -0.14);
    fork.rotation.x = -0.26;
    forkPivot.add(fork);

    const bars = createOutlinedBox(0.94, 0.08, 0.08, STEEL_DARK);
    bars.position.set(0, 0.92, -0.24);
    forkPivot.add(bars);

    g.add(forkPivot);
    this.frontWheelPivots.push(forkPivot);

    const wr = makeWheel(0.42, 0.18, 0xd4dae0);
    wr.position.set(0, 0.42, -0.82);
    g.add(wr);
    this.wheels.push(wr);

    const frame = createOutlinedBox(0.32, 0.55, 1.5, STEEL_DARK);
    frame.position.set(0, 0.72, 0);
    g.add(frame);
    const fairing = createOutlinedBox(0.42, 0.34, 1.2, CAT_YELLOW);
    fairing.position.set(0, 1.0, 0.12);
    g.add(fairing);

    // Rider in plaid blue/white shirt + helmet
    const torso = createOutlinedBox(0.46, 0.68, 0.32, 0x2b6cb0);
    torso.position.set(0, 1.55, -0.1);
    torso.rotation.x = 0.24;
    g.add(torso);
    const helmet = createOutlinedBox(0.34, 0.34, 0.36, 0xf2f4f7);
    helmet.position.set(0, 2.04, 0.05);
    g.add(helmet);

    this.headlights = makeHeadlights(g, 1.15, 0.75, 0.0);
  }

  _buildOperator(g) {
    const legs = createOutlinedBox(0.44, 0.85, 0.28, 0x2a4365);
    legs.position.set(0, 0.44, 0);
    g.add(legs);
    const shirt = createOutlinedBox(0.56, 0.76, 0.34, 0xd9481f);
    shirt.position.set(0, 1.24, 0);
    g.add(shirt);
    const head = createOutlinedBox(0.34, 0.34, 0.34, 0xf2c9a0);
    head.position.set(0, 1.82, 0);
    g.add(head);
    const hat = createOutlinedBox(0.42, 0.18, 0.44, CAT_YELLOW);
    hat.position.set(0, 2.02, 0.02);
    g.add(hat);
  }

  getCabCameraPose() {
    // Returns local-space eye position and forward look-at point in tiltGroup (or turretGroup for Excavator)
    if (this.type === 'dozer') {
      return {
        node: this.tiltGroup,
        eye: new THREE.Vector3(0, 2.48, -0.02),
        look: new THREE.Vector3(0, 1.75, 11.0),
      };
    }
    if (this.type === 'loader') {
      return {
        node: this.tiltGroup,
        eye: new THREE.Vector3(0, 2.86, 0.82),
        look: new THREE.Vector3(0, 1.85, 11.5),
      };
    }
    if (this.type === 'hauler') {
      return {
        node: this.tiltGroup,
        eye: new THREE.Vector3(0, 2.74, 2.18),
        look: new THREE.Vector3(0, 2.0, 14.0),
      };
    }
    if (this.type === 'excavator') {
      return {
        node: this.turretGroup || this.tiltGroup,
        eye: new THREE.Vector3(-0.62, 1.48, 1.24),
        look: new THREE.Vector3(0.25, 0.85, 10.0),
      };
    }
    if (this.type === 'pickup') {
      return {
        node: this.tiltGroup,
        eye: new THREE.Vector3(0, 1.82, 1.15),
        look: new THREE.Vector3(0, 1.45, 14.0),
      };
    }
    if (this.type === 'dirtbike') {
      return {
        node: this.tiltGroup,
        eye: new THREE.Vector3(0, 2.12, 0.35),
        look: new THREE.Vector3(0, 1.65, 12.0),
      };
    }
    return {
      node: this.tiltGroup,
      eye: new THREE.Vector3(0, 1.92, 0.25),
      look: new THREE.Vector3(0, 1.78, 10.0),
    };
  }

  _collectPaintTargets() {
    const paintable = new Set([CAT_YELLOW, CAT_YELLOW_DARK, PICKUP_RED]);
    this.tiltGroup.traverse((child) => {
      if (!child.isMesh || !child.material || !child.material.color) return;
      if (child === this.loadMesh || child === this.bladeDirtWave) return;
      const hex = child.material.color.getHex();
      if (paintable.has(hex)) {
        child.material = child.material.clone();
        this.paintTargets.push({
          mesh: child,
          origHex: hex,
          isAccent: hex === CAT_YELLOW_DARK,
        });
      }
    });
  }

  _buildModAttachments() {
    if (this.type === 'onfoot' || this.type === 'dirtbike') return;
    let mountParent = this.tiltGroup;
    let offset = [0, 0.72, 2.38];
    let scale = 1.0;

    if (this.type === 'dozer' && this.bladeGroup) {
      mountParent = this.bladeGroup;
      offset = [0, 0.08, 0.62];
      scale = 1.05;
    } else if (this.type === 'loader' && this.bucketGroup) {
      mountParent = this.bucketGroup;
      offset = [0, 0.04, 0.25];
      scale = 1.0;
    } else if (this.type === 'pickup') {
      mountParent = this.tiltGroup;
      offset = [0, 0.56, 2.42];
      scale = 0.88;
    } else if (this.type === 'hauler') {
      mountParent = this.tiltGroup;
      offset = [0, 0.92, 3.12];
      scale = 1.05;
    } else if (this.type === 'excavator' && this.bucketGroup) {
      mountParent = this.bucketGroup;
      offset = [0, -0.32, 0.05];
      scale = 0.72;
    }

    const root = new THREE.Group();
    root.position.set(offset[0], offset[1], offset[2]);
    root.scale.setScalar(scale);

    // 1. 4.4m Nordic Snow / Dirt V-Plow
    const plow = new THREE.Group();
    const plowBracket = createOutlinedBox(1.5, 0.55, 0.45, STEEL_DARK);
    plowBracket.position.set(0, 0.24, -0.15);
    plow.add(plowBracket);

    const wingL = createOutlinedBox(2.25, 1.18, 0.28, BEACON_ORANGE);
    wingL.position.set(-1.05, 0.34, 0.38);
    wingL.rotation.y = 0.26;
    wingL.rotation.x = 0.14;
    plow.add(wingL);

    const wingR = createOutlinedBox(2.25, 1.18, 0.28, BEACON_ORANGE);
    wingR.position.set(1.05, 0.34, 0.38);
    wingR.rotation.y = -0.26;
    wingR.rotation.x = 0.14;
    plow.add(wingR);

    const nose = createOutlinedBox(0.36, 1.24, 0.36, STEEL_DARK);
    nose.position.set(0, 0.34, 0.66);
    plow.add(nose);

    const lipL = createOutlinedBox(2.28, 0.22, 0.32, STEEL_DARK);
    lipL.position.set(-1.05, -0.2, 0.44);
    lipL.rotation.y = 0.26;
    plow.add(lipL);

    const lipR = createOutlinedBox(2.28, 0.22, 0.32, STEEL_DARK);
    lipR.position.set(1.05, -0.2, 0.44);
    lipR.rotation.y = -0.26;
    plow.add(lipR);

    for (const sx of [-2.05, 2.05]) {
      const marker = createOutlinedCyl(0.05, 0.05, 0.85, 6, CAT_YELLOW);
      marker.position.set(sx, 1.18, 0.12);
      plow.add(marker);
    }
    plow.visible = false;
    root.add(plow);

    // 2. Heavy Twin Log & Pallet Forks
    const forks = new THREE.Group();
    const carriage = createOutlinedBox(2.5, 1.15, 0.22, STEEL_DARK);
    carriage.position.set(0, 0.42, 0.05);
    forks.add(carriage);
    const guardBar = createOutlinedBox(2.55, 0.22, 0.26, CAT_YELLOW);
    guardBar.position.set(0, 1.02, 0.08);
    forks.add(guardBar);

    for (const sx of [-0.72, 0.72]) {
      const tine = createOutlinedBox(0.24, 0.16, 2.3, STEEL_MID);
      tine.position.set(sx, -0.08, 1.22);
      forks.add(tine);
      const tip = createOutlinedBox(0.22, 0.1, 0.36, CAT_YELLOW);
      tip.position.set(sx, -0.1, 2.42);
      forks.add(tip);
    }
    const grapple = createOutlinedBox(1.85, 0.18, 0.22, BEACON_ORANGE);
    grapple.position.set(0, 0.84, 0.75);
    forks.add(grapple);
    forks.visible = false;
    root.add(forks);

    // 3. Extended Crane Jib Boom & Winch Hook
    const jib = new THREE.Group();
    const jibBase = createOutlinedBox(1.65, 0.75, 0.32, STEEL_DARK);
    jibBase.position.set(0, 0.35, 0.05);
    jib.add(jibBase);

    const jibArm = createOutlinedBox(0.36, 0.38, 2.95, CAT_YELLOW);
    jibArm.position.set(0, 1.15, 1.32);
    jibArm.rotation.x = -0.36;
    jib.add(jibArm);

    const jibCollar = createOutlinedBox(0.46, 0.46, 0.55, STEEL_DARK);
    jibCollar.position.set(0, 0.85, 0.55);
    jibCollar.rotation.x = -0.36;
    jib.add(jibCollar);

    const cable = createOutlinedCyl(0.035, 0.035, 1.25, 6, STEEL_DARK);
    cable.position.set(0, 0.98, 2.65);
    jib.add(cable);

    const hookBlock = createOutlinedBox(0.38, 0.42, 0.26, BEACON_ORANGE);
    hookBlock.position.set(0, 0.28, 2.65);
    jib.add(hookBlock);

    const hookTip = createOutlinedBox(0.14, 0.28, 0.26, STEEL_DARK);
    hookTip.position.set(0, -0.02, 2.74);
    jib.add(hookTip);
    jib.visible = false;
    root.add(jib);

    mountParent.add(root);
    this.modAttach = { root, plow, forks, jib };
  }

  _syncCapacity() {
    const upgrades = this._cachedUpgrades || {};
    let base = this.baseMaxLoadTonnes;
    if (this.type === 'hauler') {
      base = upgrades.mega_bed ? 30.0 : this.baseMaxLoadTonnes;
    } else if (this.type === 'loader') {
      base = upgrades.mega_bed ? 8.0 : this.baseMaxLoadTonnes;
    } else if (this.type === 'excavator') {
      base = upgrades.mega_bed ? 11.0 : this.baseMaxLoadTonnes;
    } else if (this.type === 'pickup' || this.type === 'dozer') {
      base = this.modConfig.attachment === 'jib' || this.modConfig.capacityMult > 1.05 ? 6.0 : 0;
    }
    this.maxLoadTonnes = Math.round(base * (this.modConfig.capacityMult || 1.0) * 10) / 10;
    if (this.loadTonnes > this.maxLoadTonnes) this.loadTonnes = this.maxLoadTonnes;
    this._syncLoadVisual();
  }

  applyModConfig(cfg) {
    this.modConfig = normalizeModConfig(cfg);
    this.modTorqueMult = this.modConfig.torque;

    // 1. Dynamic Livery Paint
    if (this.modConfig.paint) {
      const baseColor = new THREE.Color(this.modConfig.paint);
      const darkColor = baseColor.clone().multiplyScalar(0.8);
      for (const t of this.paintTargets) {
        t.mesh.material.color.copy(t.isAccent ? darkColor : baseColor);
      }
    } else {
      for (const t of this.paintTargets) {
        t.mesh.material.color.setHex(t.origHex);
      }
    }

    // 2. Wheel Scaling & Suspension Lift
    const ws = this.modConfig.wheelScale;
    for (const w of this.wheels) {
      w.scale.setScalar(ws);
    }
    for (const tr of this.tracks) {
      tr.group.scale.set(1, 0.9 + ws * 0.1, 1);
    }
    this.chassisLiftY = (ws - 1.0) * (this.type === 'pickup' || this.type === 'dirtbike' ? 0.44 : 0.62);
    this.tiltGroup.position.y = this.chassisLiftY;

    // 3. Quick-Swap [bracket] Attachment Geometry
    const att = this.modConfig.attachment;
    if (this.modAttach) {
      this.modAttach.plow.visible = att === 'plow';
      this.modAttach.forks.visible = att === 'forks';
      this.modAttach.jib.visible = att === 'jib';
    }
    const hideStock = att !== 'bucket' && (this.type === 'dozer' || this.type === 'loader');
    for (const m of this.stockToolMeshes) {
      m.visible = !hideStock;
    }

    // 4. Capacity Multiplier
    this._syncCapacity();
  }

  getMaxSpeed() {
    return (this.ranges[this.rangeIndex] || 10) * this.speedMultiplier * this.modTorqueMult;
  }

  applyUpgrades(upgrades) {
    this._cachedUpgrades = upgrades || {};
    this.speedMultiplier = upgrades?.engine_upgrade ? 1.3 : 1.0;
    this.compactorOwned = Boolean(upgrades?.road_compactor);
    if (!this.compactorOwned) this.compactorActive = false;
    if (this.compactorRoller) {
      this.compactorRoller.group.visible = this.compactorOwned && this.compactorActive;
    }
    this._syncCapacity();
  }

  toggleCompactor() {
    if (!this.compactorOwned || !this.compactorRoller) return false;
    this.compactorActive = !this.compactorActive;
    this.compactorRoller.group.visible = this.compactorActive;
    return this.compactorActive;
  }

  setRange(idx) {
    this.rangeIndex = Math.max(0, Math.min(this.ranges.length - 1, idx));
  }

  toggleLights() {
    this.lightsOn = !this.lightsOn;
    if (this.headlights) {
      this.headlights.spot.intensity = this.lightsOn ? 8 : 0;
    }
  }

  toggleBrake() {
    this.brakeSet = !this.brakeSet;
  }

  getForward(target = new THREE.Vector3()) {
    return target.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
  }

  getAttachmentWorldPos() {
    const fwd = this.getForward();
    if (this.type === 'dozer') {
      return new THREE.Vector3(this.pos.x + fwd.x * 2.55, this.pos.y, this.pos.z + fwd.z * 2.55);
    }
    if (this.type === 'loader') {
      return new THREE.Vector3(this.pos.x + fwd.x * 3.4, this.pos.y, this.pos.z + fwd.z * 3.4);
    }
    if (this.type === 'excavator') {
      const ang = this.yaw + this.turretYaw;
      return new THREE.Vector3(this.pos.x + Math.sin(ang) * 4.7, this.pos.y, this.pos.z + Math.cos(ang) * 4.7);
    }
    if (this.type === 'hauler') {
      return new THREE.Vector3(this.pos.x - fwd.x * 3.5, this.pos.y, this.pos.z - fwd.z * 3.5);
    }
    if (this.type === 'pickup') {
      return new THREE.Vector3(this.pos.x + fwd.x * 2.8, this.pos.y, this.pos.z + fwd.z * 2.8);
    }
    return this.pos.clone();
  }

  addCargo(tonnes, material) {
    if (this.maxLoadTonnes <= 0) return 0;
    const space = this.maxLoadTonnes - this.loadTonnes;
    const added = Math.min(space, tonnes);
    if (added > 0.01) {
      this.loadTonnes += added;
      this.loadMaterial = material;
      this._syncLoadVisual();
    }
    return added;
  }

  _syncLoadVisual() {
    if (!this.loadMesh) return;
    const ratio = this.maxLoadTonnes > 0 ? this.loadTonnes / this.maxLoadTonnes : 0;
    if (ratio < 0.03) {
      this.loadMesh.visible = false;
      return;
    }
    this.loadMesh.visible = true;
    const info = MAT_INFO[this.loadMaterial] || MAT_INFO[MAT.SAND];
    this.loadMesh.material.color.setRGB(info.color[0], info.color[1], info.color[2]);

    if (this.type === 'hauler') {
      this.loadMesh.scale.set(1.0, 0.35 + ratio * 0.85, 1.0);
      this.loadMesh.position.y = 0.42 + ratio * 0.36;
    } else if (this.type === 'loader') {
      this.loadMesh.scale.set(1.6, 0.25 + ratio * 0.65, 0.8);
    } else if (this.type === 'excavator') {
      this.loadMesh.scale.set(1.1, 0.25 + ratio * 0.6, 0.85);
    }
  }

  resetPosition(terrain) {
    this.pos.copy(this.spawnPos);
    this.pos.y = terrain.getHeight(this.pos.x, this.pos.z);
    this.yaw = this.spawnYaw;
    this.speed = 0;
    this.vel.set(0, 0, 0);
    this.verticalVel = 0;
    this.grounded = true;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
  }

  update(dt, input, isActive, terrain, particles, audio, allVehicles, callbacks, weather = 'sunny') {
    const fwd = this.getForward();
    let throttle = 0;
    let steer = 0;
    let earthmovingIntensity = 0;
    let boosting = false;

    if (isActive) {
      if (input.forward) throttle += 1;
      if (input.backward) throttle -= 1;
      if (input.left) steer += 1;
      if (input.right) steer -= 1;

      if (Math.abs(input.joyThrottle || 0) > 0.04) throttle = input.joyThrottle;
      if (Math.abs(input.joySteer || 0) > 0.04) steer = input.joySteer;

      if (input.boost && throttle > 0.1 && this.boostEnergy > 0.05 && this.type !== 'onfoot') {
        boosting = true;
        this.boostEnergy = Math.max(0, this.boostEnergy - dt * 0.42);
      } else {
        this.boostEnergy = Math.min(1, this.boostEnergy + dt * 0.24);
      }
    }

    // Smooth front-wheel steering yaw animation!
    const maxSteer = this.type === 'dirtbike' ? 0.52 : 0.42;
    const targetSteer = isActive ? steer * maxSteer : 0;
    this.steerAngle += (targetSteer - this.steerAngle) * Math.min(1, dt * 11);
    for (const pivot of this.frontWheelPivots) {
      pivot.rotation.y = this.steerAngle;
    }

    const groundMat = terrain.getMaterialAt(this.pos.x, this.pos.z);
    const matInfo = MAT_INFO[groundMat] || MAT_INFO[MAT.DIRT];
    const inWater = terrain.isInWater(this.pos.x, this.pos.z);

    // Traction & water drag (rain makes dirt/mud slick; Packed Road gives 1.28x speed & grip!)
    let grip = matInfo.grip;
    if (weather === 'rain' && (groundMat === MAT.MUD || groundMat === MAT.DIRT)) {
      grip *= 0.84;
    }
    if (this.type === 'dozer' || this.type === 'excavator') {
      grip = Math.max(0.84, grip);
    }
    if (inWater) {
      grip *= this.type === 'dozer' ? 0.84 : 0.65;
    }

    const boostMult = boosting ? (this.type === 'pickup' || this.type === 'dirtbike' ? 1.48 : 1.25) : 1.0;
    // Dozer slows slightly under heavy pushed dirt load for authentic earthmoving resistance feel!
    const loadDrag = this.type === 'dozer' ? 1 - this.dozerLoad * 0.28 : 1.0;
    const maxSpd = this.getMaxSpeed() * grip * boostMult * loadDrag;

    if (this.brakeSet || !isActive) {
      this.speed *= Math.exp(-7 * dt);
      if (Math.abs(this.speed) < 0.05) this.speed = 0;
    } else if (this.type === 'onfoot') {
      const targetSpd = throttle * 9.0;
      this.speed += (targetSpd - this.speed) * Math.min(1, dt * 12);
      this.yaw += steer * 2.8 * dt;
    } else {
      const normal = terrain.getNormal(this.pos.x, this.pos.z);
      const slopeDot = normal.x * fwd.x + normal.z * fwd.z;
      const torqueBoost = (1 + (3 - this.rangeIndex) * 0.38) * this.speedMultiplier * this.modTorqueMult * (boosting ? 1.45 : 1.0);

      if (Math.abs(throttle) > 0.01) {
        const target = throttle > 0 ? maxSpd * throttle : maxSpd * 0.58 * throttle;
        this.speed += (target - this.speed) * Math.min(1, dt * (this.accel / Math.max(3, maxSpd)) * torqueBoost);
      } else {
        this.speed *= Math.exp(-3.4 * dt);
      }

      if (this.grounded) {
        this.speed += slopeDot * 6.2 * dt;
      }

      if (this.type === 'dozer' || this.type === 'excavator') {
        this.yaw += steer * this.turnRate * dt;
      } else {
        const speedFactor = Math.min(1, Math.abs(this.speed) / 2.2);
        const revSign = this.speed >= -0.1 ? 1 : -1;
        this.yaw += steer * this.turnRate * speedFactor * revSign * dt;
      }
    }

    // Animate scrolling treads & cleats on tracked machines (Dozer & Excavator)
    if (this.tracks.length > 0) {
      for (const tr of this.tracks) {
        // Left track (side = -1) slows on left turn (+steer), speeds up on right turn
        const sideSpd = this.speed - tr.side * steer * (isActive ? 2.4 : 0);
        if (Math.abs(sideSpd) > 0.05) {
          tr.tex.offset.y -= sideSpd * dt * 0.65;
          tr.phase = (tr.phase + sideSpd * dt * 0.65) % 1;
          if (tr.phase < 0) tr.phase += 1;
          for (const c of tr.cleats) {
            const u = (c.idx / c.total + tr.phase) % 1;
            c.mesh.position.z = (u - 0.5) * c.length;
          }
        }
      }
    }

    // Turbo exhaust flame sparks!
    if (boosting && Math.random() < 0.7) {
      particles.spawnSpark(
        this.pos.x - fwd.x * 2.0,
        this.pos.y + 0.85,
        this.pos.z - fwd.z * 2.0,
        Math.random() < 0.5 ? 0xff6b00 : 0xffd230,
        3.2
      );
    }

    // Horizontal motion + 280m world boundary clamp
    const prevX = this.pos.x;
    const prevZ = this.pos.z;
    const halfBound = 132;
    this.pos.x = Math.max(-halfBound, Math.min(halfBound, this.pos.x + Math.sin(this.yaw) * this.speed * dt));
    this.pos.z = Math.max(-halfBound, Math.min(halfBound, this.pos.z + Math.cos(this.yaw) * this.speed * dt));

    // Check East Bank crossing for Stage 1 Step 3
    if (isActive && this.pos.x > riverCenterX(this.pos.z) + riverHalfWidth(this.pos.z) + 4) {
      callbacks.onCrossedEastBank?.();
    }

    // Vertical physics — supports launching airborne off ramps & hills!
    const groundY = terrain.getHeight(this.pos.x, this.pos.z);
    if (this.grounded) {
      const prevGroundY = terrain.getHeight(prevX, prevZ);
      const climbVel = (groundY - prevGroundY) / Math.max(0.008, dt);
      if ((this.type === 'pickup' || this.type === 'dirtbike') && this.speed > 11.0 && this.verticalVel > 2.8 && climbVel < this.verticalVel - 2.0) {
        this.grounded = false;
        this.airTime = 0;
        this.jumpStartX = this.pos.x;
        this.jumpStartZ = this.pos.z;
        const rx = riverCenterX(this.pos.z);
        this.jumpStartedSide = Math.sign(this.pos.x - rx) || 1;
        this.crossedRiverAirborne = false;
        this.verticalVel = Math.max(this.verticalVel * 1.18, 8.2);
      } else {
        this.pos.y = groundY;
        this.verticalVel = Math.max(0, Math.min(14, climbVel));
      }
    } else {
      this.airTime += dt;
      this.verticalVel -= 18.0 * dt;
      this.pos.y += this.verticalVel * dt;

      const rx = riverCenterX(this.pos.z);
      const rw = riverHalfWidth(this.pos.z);
      if (Math.abs(this.pos.x - rx) < rw * 0.95 && this.pos.y > WATER_LEVEL + 0.6) {
        this.crossedRiverAirborne = true;
      }

      if (this.pos.y <= groundY) {
        this.pos.y = groundY;
        this.grounded = true;
        this.verticalVel = 0;
        const jumpDist = Math.hypot(this.pos.x - this.jumpStartX, this.pos.z - this.jumpStartZ);
        if (jumpDist >= 10 && this.airTime > 0.55) {
          callbacks.onBigJump?.(jumpDist, this.airTime);
        }
        if (this.type === 'pickup' && this.crossedRiverAirborne) {
          const landSide = Math.sign(this.pos.x - riverCenterX(this.pos.z));
          if (landSide !== 0 && landSide !== this.jumpStartedSide && !terrain.isInWater(this.pos.x, this.pos.z)) {
            callbacks.onRiverJump?.(jumpDist);
          }
        }
        this.crossedRiverAirborne = false;
      }
    }

    // Stunt Ring detection for fast vehicles (Red Pickup / Dirt Bike)
    if (isActive && (this.type === 'pickup' || this.type === 'dirtbike')) {
      for (const ring of terrain.stuntRingMeshes) {
        if (ring.collected) continue;
        const d3 = Math.hypot(
          this.pos.x - ring.x,
          (this.pos.y + 1.0) - ring.y,
          this.pos.z - ring.z
        );
        if (d3 < 5.2) {
          callbacks.onStuntRingHit?.(ring);
        }
      }
    }

    // Road Compactor Roller active compaction (Dozer & Loader)!
    if (this.compactorOwned && this.compactorActive && this.compactorRoller && this.grounded && Math.abs(this.speed) > 0.35) {
      this.compactorRoller.drum.rotation.x += (this.speed * dt) / 0.56;
      const rx = this.pos.x - fwd.x * 2.6;
      const rz = this.pos.z - fwd.z * 2.6;
      const newlyPacked = terrain.compactRoad(rx, rz, 2.75);
      if (newlyPacked > 0) {
        callbacks.onRoadCompacted?.(newlyPacked);
      }
      earthmovingIntensity = Math.max(earthmovingIntensity, 0.35);
      if (Math.random() < 0.35) {
        particles.spawnClod(rx, terrain.getHeight(rx, rz) + 0.25, rz, (Math.random() - 0.5) * 1.4, 0.8, (Math.random() - 0.5) * 1.4, MAT.COMPACTED, 0.65, 0.45);
      }
    }

    // Spin wheels & leave permanent tire ruts + water splashes
    if (Math.abs(this.speed) > 0.35 && this.grounded && this.type !== 'onfoot') {
      for (const w of this.wheels) {
        w.rotation.x += (this.speed * dt) / 0.6;
      }
      if (Math.random() < 0.45 && !(this.compactorOwned && this.compactorActive)) {
        terrain.stampRut(this.pos.x, this.pos.z, this.weight * 0.65);
      }
      if (inWater && Math.random() < 0.35) {
        particles.spawnSplash(this.pos.x, Math.max(WATER_LEVEL, terrain.getHeight(this.pos.x, this.pos.z)) + 0.15, this.pos.z);
        if (Math.random() < 0.12) audio.playSplash();
      }
      // Diesel exhaust puffs (Dozer emits heavier darker exhaust under heavy dirt load!)
      if (this.type === 'dozer' || this.type === 'loader' || this.type === 'hauler' || this.type === 'excavator') {
        const heavy = this.type === 'dozer' && this.dozerLoad > 0.18;
        const rate = heavy ? 0.52 : 0.14;
        if (Math.random() < rate) {
          const exX = this.pos.x + fwd.x * (this.type === 'dozer' ? 1.1 : -1.0);
          const exZ = this.pos.z + fwd.z * (this.type === 'dozer' ? 1.1 : -1.0);
          particles.spawnExhaust(exX, this.pos.y + 2.9, exZ, heavy);
        }
      }
    }

    // Tree collision / felling
    for (const tree of terrain.trees) {
      if (tree.felled) continue;
      const dist = Math.hypot(this.pos.x - tree.x, this.pos.z - tree.z);
      const hitDist = this.radius + tree.radius;
      if (dist < hitDist) {
        const canFell =
          this.type === 'dozer' ||
          this.modConfig.attachment === 'plow' ||
          this.modConfig.attachment === 'forks' ||
          (this.type === 'loader' && Math.abs(this.speed) > 3.5);
        if (canFell) {
          if (terrain.fellTree(tree, fwd.x, fwd.z)) {
            audio.playTreeCrack();
            this.speed *= 0.78;
            callbacks.onTreeFelled?.(tree);
          }
        } else {
          const nx = (this.pos.x - tree.x) / (dist || 1);
          const nz = (this.pos.z - tree.z) / (dist || 1);
          this.pos.x = tree.x + nx * hitDist;
          this.pos.z = tree.z + nz * hitDist;
          this.speed *= 0.35;
        }
      }
    }

    // Giant Boulder push interaction (Dozer or any rig with Log Forks / Snow V-Plow)
    if (terrain.boulder && this.type !== 'onfoot') {
      const b = terrain.boulder;
      const hasHeavyFront =
        this.type === 'dozer' ||
        this.modConfig.attachment === 'forks' ||
        this.modConfig.attachment === 'plow';
      const attach = hasHeavyFront ? this.getAttachmentWorldPos() : this.pos;
      const pushRadius = hasHeavyFront ? 2.35 : this.radius;
      const dx = b.pos.x - attach.x;
      const dz = b.pos.z - attach.z;
      const dist = Math.hypot(dx, dz);
      const minDist = pushRadius + b.radius;
      if (dist < minDist && dist > 0.01) {
        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = minDist - dist;

        if (hasHeavyFront) {
          const attMult = this.modConfig.attachment === 'forks' ? 1.6 : this.modConfig.attachment === 'plow' ? 1.35 : 1.0;
          const power = (this.rangeIndex <= 1 ? 1.55 : 0.95) * attMult * Math.min(1.5, this.modTorqueMult);
          b.pos.x += nx * overlap * 0.88;
          b.pos.z += nz * overlap * 0.88;
          const pushSpd = Math.max(2.0, Math.abs(this.speed) * 1.15) * power;
          b.vel.x += nx * pushSpd * dt * 11;
          b.vel.z += nz * pushSpd * dt * 11;
          this.speed *= 0.92;
          this.dozerLoad = Math.min(1, this.dozerLoad + dt * 2.2);
          earthmovingIntensity = Math.max(earthmovingIntensity, 0.7);
        } else {
          this.pos.x -= nx * overlap;
          this.pos.z -= nz * overlap;
          this.speed *= 0.3;
        }
      }
    }

    // Vehicle-to-vehicle soft separation
    for (const other of allVehicles) {
      if (other === this || !other.unlocked || other.type === 'onfoot' || this.type === 'onfoot') continue;
      const dx = this.pos.x - other.pos.x;
      const dz = this.pos.z - other.pos.z;
      const dist = Math.hypot(dx, dz);
      const minDist = (this.radius + other.radius) * 0.85;
      if (dist < minDist && dist > 0.01) {
        const push = (minDist - dist) * 0.5;
        this.pos.x += (dx / dist) * push;
        this.pos.z += (dz / dist) * push;
      }
    }

    // Machine-specific Hydraulics & Earthmoving!
    if (this.type === 'dozer') {
      earthmovingIntensity = Math.max(
        earthmovingIntensity,
        this._updateDozer(dt, input, isActive, terrain, particles, audio, callbacks)
      );
    } else if (this.type === 'loader') {
      earthmovingIntensity = Math.max(
        earthmovingIntensity,
        this._updateLoader(dt, input, isActive, terrain, particles, audio, allVehicles, callbacks)
      );
    } else if (this.type === 'hauler') {
      earthmovingIntensity = Math.max(
        earthmovingIntensity,
        this._updateHauler(dt, input, isActive, terrain, particles, audio, callbacks)
      );
    } else if (this.type === 'excavator') {
      earthmovingIntensity = Math.max(
        earthmovingIntensity,
        this._updateExcavator(dt, input, isActive, terrain, particles, audio, allVehicles, callbacks)
      );
    }

    // Workshop Mod Attachment active physics for non-dozer rigs (Snow V-Plow & Pickup Crane Jib)!
    if (this.type !== 'dozer' && this.modConfig.attachment === 'plow' && this.grounded && this.speed > 0.5) {
      const reach = this.type === 'hauler' ? 3.55 : this.type === 'loader' ? 3.45 : 2.85;
      const px = this.pos.x + fwd.x * reach;
      const pz = this.pos.z + fwd.z * reach;
      const groundAtPlow = terrain.getHeight(px, pz);
      const targetY = groundAtPlow - 0.14;
      const strength = Math.min(2.1, this.speed * 0.24 * Math.min(1.6, this.modTorqueMult));
      const res = terrain.pushDirt(px, pz, fwd.x, fwd.z, 2.55, targetY, strength);
      if (res.movedVolume > 0.008) {
        callbacks?.onDirtMoved?.(res.movedVolume);
        earthmovingIntensity = Math.max(earthmovingIntensity, Math.min(1, res.movedVolume * 1.7));
        if (Math.random() < 0.72) {
          const side = (Math.random() - 0.5) * 3.8;
          particles.spawnClod(
            px - fwd.z * side + fwd.x * 0.5,
            groundAtPlow + 0.35,
            pz + fwd.x * side + fwd.z * 0.5,
            fwd.x * (this.speed * 0.55 + 1.5) + (Math.random() - 0.5) * 2.6,
            1.7 + Math.random() * 1.6,
            fwd.z * (this.speed * 0.55 + 1.5) + (Math.random() - 0.5) * 2.6,
            res.material,
            1.1
          );
        }
      }
    }

    if ((this.type === 'pickup' || this.type === 'dozer') && this.modConfig.attachment === 'jib' && isActive && this.maxLoadTonnes > 0) {
      const p = this.getAttachmentWorldPos();
      if (input.actionPrimary && this.loadTonnes < this.maxLoadTonnes) {
        const scooped = terrain.scoopDirt(p.x, p.z, 3.0, 1.15 * dt * 8);
        if (scooped.volume > 0.002) {
          const added = this.addCargo(scooped.volume * 4.5, scooped.material);
          if (added > 0) callbacks.onMaterialLoaded?.(added, scooped.material, p);
          earthmovingIntensity = Math.max(earthmovingIntensity, 0.75);
          if (Math.random() < 0.6) {
            particles.spawnClod(p.x, terrain.getHeight(p.x, p.z) + 0.6, p.z, (Math.random() - 0.5) * 2, 2.2, (Math.random() - 0.5) * 2, scooped.material);
          }
        }
      } else if (input.actionSecondary && this.loadTonnes > 0.05) {
        const dumpRate = Math.min(this.loadTonnes, 6.2 * dt);
        this.loadTonnes -= dumpRate;
        this._syncLoadVisual();
        earthmovingIntensity = Math.max(earthmovingIntensity, 0.6);
        if (Math.hypot(p.x - LANDMARKS.sandBay.x, p.z - LANDMARKS.sandBay.z) < LANDMARKS.sandBay.radius + 1.2) {
          callbacks.onMaterialDelivered?.(dumpRate, this.loadMaterial, p);
        } else {
          terrain.dumpDirt(p.x, p.z, 2.6, dumpRate * 0.25, this.loadMaterial);
        }
      }
    }

    // Align 3D transform to terrain surface normal smoothly
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;

    const surfN = terrain.getNormal(this.pos.x, this.pos.z);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);
    const pitch = Math.asin(Math.max(-0.55, Math.min(0.55, -(surfN.x * fwd.x + surfN.z * fwd.z))));
    let roll = Math.asin(Math.max(-0.55, Math.min(0.55, surfN.x * rightX + surfN.z * rightZ)));

    if (this.type === 'dirtbike') {
      roll += steer * Math.min(0.45, Math.abs(this.speed) * 0.03);
    }

    const blend = Math.min(1, dt * 10);
    this.tiltGroup.rotation.x += (pitch - this.tiltGroup.rotation.x) * blend;
    this.tiltGroup.rotation.z += (roll - this.tiltGroup.rotation.z) * blend;

    if (this.beacon && isActive) {
      this.beacon.rotation.y += dt * 6;
    }

    if (isActive) {
      audio.updateEngine(Math.abs(this.speed), Math.abs(throttle), this.type, earthmovingIntensity);
    }
  }

  _updateDozer(dt, input, isActive, terrain, particles, audio, callbacks) {
    let intensity = 0;
    if (isActive) {
      if (input.toolDown) {
        this.autoLevel = false;
        this.floatMode = false;
        this.bladeOffset = Math.max(-0.55, this.bladeOffset - 1.15 * dt);
      }
      if (input.toolUp) {
        this.autoLevel = false;
        this.floatMode = false;
        this.bladeOffset = Math.min(1.2, this.bladeOffset + 1.15 * dt);
      }
    }

    const fwd = this.getForward();
    const bx = this.pos.x + fwd.x * 2.55;
    const bz = this.pos.z + fwd.z * 2.55;
    const groundAtBlade = terrain.getHeight(bx, bz);

    let bladeWorldY;
    if (this.autoLevel) {
      bladeWorldY = this.autoLevelHeight;
      this.bladeOffset = Math.max(-0.5, Math.min(1.1, bladeWorldY - this.pos.y));
    } else if (this.floatMode) {
      bladeWorldY = groundAtBlade - 0.08;
      this.bladeOffset = Math.max(-0.35, Math.min(0.8, bladeWorldY - this.pos.y));
    } else {
      bladeWorldY = this.pos.y + this.bladeOffset;
    }

    if (this.bladeGroup) {
      this.bladeGroup.position.y = 0.55 + this.bladeOffset * 0.85;
    }

    // Active earthmoving when driving forward with blade lowered into terrain!
    if (this.speed > 0.35 && bladeWorldY < groundAtBlade + 0.08) {
      const plowWidth = this.modConfig.attachment === 'plow' ? 2.65 : 2.0;
      const strength = Math.min(2.2, this.speed * 0.25 * Math.min(1.5, this.modTorqueMult) * (this.modConfig.attachment === 'plow' ? 1.25 : 1.0));
      const res = terrain.pushDirt(bx, bz, fwd.x, fwd.z, plowWidth, bladeWorldY, strength);
      if (res.movedVolume > 0.01) {
        callbacks?.onDirtMoved?.(res.movedVolume);
        intensity = Math.min(1, res.movedVolume * 1.8);
        this.dozerLoad = Math.min(1, this.dozerLoad + res.movedVolume * 2.0);
        if (this.bladeDirtWave) {
          this.bladeDirtWave.visible = true;
          const info = MAT_INFO[res.material] || MAT_INFO[MAT.DIRT];
          this.bladeDirtWave.material.color.setRGB(info.color[0], info.color[1], info.color[2]);
          const hScale = Math.min(0.95, 0.25 + res.movedVolume * 1.3);
          this.bladeDirtWave.scale.set(1.75, hScale, 0.72);
        }
        if (Math.random() < 0.7) {
          const side = (Math.random() - 0.5) * 3.1;
          particles.spawnClod(
            bx - fwd.z * side + fwd.x * 0.6,
            groundAtBlade + 0.35,
            bz + fwd.x * side + fwd.z * 0.6,
            fwd.x * (this.speed * 0.6 + 1.2) + (Math.random() - 0.5) * 2,
            1.6 + Math.random() * 1.6,
            fwd.z * (this.speed * 0.6 + 1.2) + (Math.random() - 0.5) * 2,
            res.material,
            1.15
          );
        }
      } else {
        this.dozerLoad *= Math.exp(-4.0 * dt);
        if (this.bladeDirtWave) this.bladeDirtWave.visible = false;
      }
    } else {
      this.dozerLoad *= Math.exp(-4.0 * dt);
      if (this.bladeDirtWave) this.bladeDirtWave.visible = false;
    }

    return intensity;
  }

  _updateLoader(dt, input, isActive, terrain, particles, audio, allVehicles, callbacks) {
    let intensity = 0;
    if (isActive) {
      if (input.toolUp) this.boomLift = Math.min(1, this.boomLift + 0.9 * dt);
      if (input.toolDown) this.boomLift = Math.max(0, this.boomLift - 0.9 * dt);

      if (input.actionPrimary) {
        this.bucketTilt = Math.max(-0.8, this.bucketTilt - 2.6 * dt);
        this.boomLift = Math.max(0, this.boomLift - 0.6 * dt);
        if (this.boomLift < 0.38 && this.loadTonnes < this.maxLoadTonnes) {
          const p = this.getAttachmentWorldPos();
          const jibMult = this.modConfig.attachment === 'jib' ? 1.5 : 1.0;
          const scooped = terrain.scoopDirt(p.x, p.z, 2.2 * jibMult, 0.95 * jibMult * dt * 8);
          if (scooped.volume > 0.002) {
            const tonnes = scooped.volume * 3.8 * jibMult;
            const added = this.addCargo(tonnes, scooped.material);
            if (added > 0) callbacks.onMaterialLoaded?.(added, scooped.material, p);
            intensity = 0.85;
            if (Math.random() < 0.65) {
              particles.spawnClod(
                p.x + (Math.random() - 0.5) * 1.6,
                terrain.getHeight(p.x, p.z) + 0.5,
                p.z + (Math.random() - 0.5) * 1.6,
                (Math.random() - 0.5) * 2,
                2.4,
                (Math.random() - 0.5) * 2,
                scooped.material
              );
            }
          }
        }
      } else if (input.actionSecondary) {
        this.bucketTilt = Math.min(1.0, this.bucketTilt + 2.8 * dt);
        if (this.loadTonnes > 0.05) {
          const dumpRate = Math.min(this.loadTonnes, 5.2 * dt);
          const p = this.getAttachmentWorldPos();
          this.loadTonnes -= dumpRate;
          this._syncLoadVisual();
          intensity = 0.65;

          const hauler = allVehicles.find((v) => v.type === 'hauler');
          if (hauler && Math.hypot(p.x - hauler.pos.x, p.z - hauler.pos.z) < 6.5) {
            hauler.addCargo(dumpRate, this.loadMaterial);
          } else if (Math.hypot(p.x - LANDMARKS.sandBay.x, p.z - LANDMARKS.sandBay.z) < LANDMARKS.sandBay.radius) {
            callbacks.onMaterialDelivered?.(dumpRate, this.loadMaterial, p);
          } else {
            terrain.dumpDirt(p.x, p.z, 2.6, dumpRate * 0.25, this.loadMaterial);
            if (this.loadMaterial === MAT.GRAVEL && Math.hypot(p.x - LANDMARKS.ford.x, p.z - LANDMARKS.ford.z) < 22) {
              callbacks.onGravelDumpedAtFord?.(dumpRate);
            }
          }

          if (Math.random() < 0.75) {
            particles.spawnClod(
              p.x + (Math.random() - 0.5) * 1.1,
              this.pos.y + 1.0 + this.boomLift * 2.2,
              p.z + (Math.random() - 0.5) * 1.1,
              (Math.random() - 0.5) * 1.5,
              -0.5,
              (Math.random() - 0.5) * 1.5,
              this.loadMaterial,
              1.05
            );
          }
        }
      } else {
        this.bucketTilt *= Math.exp(-4 * dt);
      }
    }

    if (this.boomGroup) {
      this.boomGroup.rotation.x = 0.24 - this.boomLift * 1.05;
    }
    if (this.bucketGroup) {
      this.bucketGroup.rotation.x = this.bucketTilt * 0.85 + this.boomLift * 0.45;
    }
    return intensity;
  }

  _updateHauler(dt, input, isActive, terrain, particles, audio, callbacks) {
    let intensity = 0;

    // Auto Sand Conveyor (Shop Structure): automatically loads any Hauler parked beneath its chute at 2x speed!
    if (terrain.conveyorBuilt && this.loadTonnes < this.maxLoadTonnes - 0.05 && Math.abs(this.speed) < 2.4) {
      const dConv = Math.hypot(this.pos.x - LANDMARKS.sandConveyor.x, this.pos.z - LANDMARKS.sandConveyor.z);
      if (dConv < LANDMARKS.sandConveyor.radius) {
        const added = this.addCargo(11.5 * dt, MAT.SAND);
        if (added > 0) {
          callbacks.onMaterialLoaded?.(added, MAT.SAND, this.pos);
          intensity = Math.max(intensity, 0.55);
          if (Math.random() < 0.85) {
            particles.spawnClod(
              LANDMARKS.sandConveyor.x + (Math.random() - 0.5) * 0.9,
              this.pos.y + 3.6,
              LANDMARKS.sandConveyor.z + (Math.random() - 0.5) * 0.9,
              (Math.random() - 0.5) * 0.7,
              -3.2,
              (Math.random() - 0.5) * 0.7,
              MAT.SAND,
              1.15
            );
          }
        }
      }
    }

    if (isActive) {
      if (input.actionPrimary) {
        this.bedTilt = Math.min(1, this.bedTilt + 1.1 * dt);
      } else {
        this.bedTilt = Math.max(0, this.bedTilt - 1.3 * dt);
      }

      if (input.quickLoad && this.loadTonnes < this.maxLoadTonnes && Math.abs(this.speed) < 1.5) {
        const mat = terrain.getMaterialAt(this.pos.x, this.pos.z);
        if (mat === MAT.SAND || mat === MAT.GRAVEL || mat === MAT.AZURITE || mat === MAT.DIRT) {
          const scooped = terrain.scoopDirt(this.pos.x, this.pos.z, 3.2, 0.8 * dt * 6);
          const added = this.addCargo(Math.max(scooped.volume * 3.2, 5.5 * dt), mat);
          if (added > 0) callbacks.onMaterialLoaded?.(added, mat, this.pos);
          intensity = 0.7;
          if (Math.random() < 0.65) {
            particles.spawnClod(
              this.pos.x + (Math.random() - 0.5) * 1.8,
              this.pos.y + 3.2,
              this.pos.z + (Math.random() - 0.5) * 2.2,
              0, -2.5, 0,
              mat, 1.1
            );
          }
        }
      }
    } else {
      this.bedTilt = Math.max(0, this.bedTilt - 1.2 * dt);
    }

    if (this.bedGroup) {
      this.bedGroup.rotation.x = -this.bedTilt * 0.88;
    }

    if (this.bedTilt > 0.35 && this.loadTonnes > 0.05) {
      const spill = Math.min(this.loadTonnes, 7.5 * dt);
      this.loadTonnes -= spill;
      this._syncLoadVisual();
      intensity = 0.8;

      const drop = this.getAttachmentWorldPos();
      const inBay = Math.hypot(drop.x - LANDMARKS.sandBay.x, drop.z - LANDMARKS.sandBay.z) < LANDMARKS.sandBay.radius + 1.5
        || Math.hypot(this.pos.x - LANDMARKS.sandBay.x, this.pos.z - LANDMARKS.sandBay.z) < LANDMARKS.sandBay.radius + 1.2;

      if (inBay) {
        callbacks.onMaterialDelivered?.(spill, this.loadMaterial, drop);
      } else {
        terrain.dumpDirt(drop.x, drop.z, 3.0, spill * 0.22, this.loadMaterial);
        if (this.loadMaterial === MAT.GRAVEL && Math.hypot(drop.x - LANDMARKS.ford.x, drop.z - LANDMARKS.ford.z) < 24) {
          callbacks.onGravelDumpedAtFord?.(spill);
        }
      }

      if (Math.random() < 0.85) {
        particles.spawnClod(
          drop.x + (Math.random() - 0.5) * 1.6,
          this.pos.y + 1.5,
          drop.z + (Math.random() - 0.5) * 1.6,
          (Math.random() - 0.5) * 2.2,
          0.6,
          (Math.random() - 0.5) * 2.2,
          this.loadMaterial,
          1.25
        );
      }
    }
    return intensity;
  }

  _updateExcavator(dt, input, isActive, terrain, particles, audio, allVehicles, callbacks) {
    let intensity = 0;
    let targetStick = 0.05;
    let targetCurl = 0.1;

    if (isActive) {
      if (input.toolUp) this.boomLift = Math.min(1, this.boomLift + 0.9 * dt);
      if (input.toolDown) this.boomLift = Math.max(0, this.boomLift - 0.9 * dt);
      if (input.turretLeft) this.turretYaw += 1.65 * dt;
      if (input.turretRight) this.turretYaw -= 1.65 * dt;

      if (input.actionPrimary && this.loadTonnes < this.maxLoadTonnes) {
        // Multi-segment hydraulic digging motion: reach stick, scoop & curl bucket inward!
        this.digPhase += dt * 4.2;
        const cycle = Math.sin(this.digPhase);
        this.boomLift = Math.max(0.02, this.boomLift - 0.55 * dt);
        targetStick = 0.35 + cycle * 0.28;
        targetCurl = 0.85 + Math.max(0, -cycle) * 0.45;

        const p = this.getAttachmentWorldPos();
        const jibMult = this.modConfig.attachment === 'jib' ? 1.5 : 1.0;
        const scooped = terrain.scoopDirt(p.x, p.z, 2.5 * jibMult, 1.35 * jibMult * dt * 8);
        if (scooped.volume > 0.002) {
          const added = this.addCargo(scooped.volume * 4.8 * jibMult, scooped.material);
          if (added > 0) callbacks.onMaterialLoaded?.(added, scooped.material, p);
          intensity = 0.9;
          if (Math.random() < 0.7) {
            particles.spawnClod(p.x, terrain.getHeight(p.x, p.z) + 0.6, p.z, (Math.random() - 0.5) * 2, 2.8, (Math.random() - 0.5) * 2, scooped.material, 1.15);
          }
        }
      } else if (input.actionSecondary && this.loadTonnes > 0.05) {
        // Extend stick outward & uncurl bucket open to dump!
        targetStick = -0.35;
        targetCurl = -0.95;

        const dumpRate = Math.min(this.loadTonnes, 6.8 * dt);
        const p = this.getAttachmentWorldPos();
        this.loadTonnes -= dumpRate;
        this._syncLoadVisual();
        intensity = 0.7;

        const hauler = allVehicles.find((v) => v.type === 'hauler');
        if (hauler && Math.hypot(p.x - hauler.pos.x, p.z - hauler.pos.z) < 7.2) {
          hauler.addCargo(dumpRate, this.loadMaterial);
        } else if (Math.hypot(p.x - LANDMARKS.sandBay.x, p.z - LANDMARKS.sandBay.z) < LANDMARKS.sandBay.radius) {
          callbacks.onMaterialDelivered?.(dumpRate, this.loadMaterial, p);
        } else {
          terrain.dumpDirt(p.x, p.z, 2.4, dumpRate * 0.25, this.loadMaterial);
        }
        if (Math.random() < 0.75) {
          particles.spawnClod(p.x, this.pos.y + 2.4, p.z, (Math.random() - 0.5) * 1.5, -0.5, (Math.random() - 0.5) * 1.5, this.loadMaterial, 1.15);
        }
      } else if (this.loadTonnes > 0.2) {
        // Keep bucket curled up slightly while carrying dirt!
        targetCurl = 0.65;
        targetStick = 0.12;
      }
    }

    this.stickAngle += (targetStick - this.stickAngle) * Math.min(1, dt * 8);
    this.bucketCurl += (targetCurl - this.bucketCurl) * Math.min(1, dt * 9);

    if (this.turretGroup) this.turretGroup.rotation.y = this.turretYaw;
    if (this.boomGroup) this.boomGroup.rotation.x = 0.3 - this.boomLift * 0.85;
    if (this.stickGroup) this.stickGroup.rotation.x = this.stickAngle + this.boomLift * 0.28;
    if (this.bucketGroup) this.bucketGroup.rotation.x = this.bucketCurl;
    return intensity;
  }
}

export function createFleet(scene, terrain) {
  const specs = [
    {
      id: 'dozer',
      type: 'dozer',
      label: 'DOZER',
      toolName: 'blade',
      x: LANDMARKS.yard.x + 4,
      z: LANDMARKS.yard.z - 2,
      yaw: Math.PI * 0.45,
      ranges: [5.0, 9.0, 13.5, 17.5],
      defaultRange: 2,
      accel: 15,
      turnRate: 1.9,
      weight: 2.2,
      radius: 2.2,
      unlocked: true,
    },
    {
      id: 'loader',
      type: 'loader',
      label: 'LOADER',
      toolName: 'bucket',
      x: LANDMARKS.yard.x - 4,
      z: LANDMARKS.yard.z + 8,
      yaw: Math.PI * 0.4,
      ranges: [5.5, 10.0, 14.5, 19.0],
      defaultRange: 2,
      accel: 17,
      turnRate: 1.95,
      weight: 1.7,
      radius: 2.1,
      maxLoadTonnes: 5.5,
      unlocked: true,
    },
    {
      id: 'hauler',
      type: 'hauler',
      label: 'HAULER',
      toolName: 'dump bed',
      x: LANDMARKS.yard.x - 10,
      z: LANDMARKS.yard.z - 5,
      yaw: Math.PI * 0.48,
      ranges: [6.0, 11.0, 16.0, 21.5],
      defaultRange: 2,
      accel: 14,
      turnRate: 1.5,
      weight: 2.4,
      radius: 2.5,
      maxLoadTonnes: 18.0,
      unlocked: true,
    },
    {
      id: 'pickup',
      type: 'pickup',
      label: 'RED PICKUP',
      toolName: '4x4 turbo',
      x: LANDMARKS.hiddenTruck.x,
      z: LANDMARKS.hiddenTruck.z,
      yaw: -Math.PI * 0.55,
      ranges: [10.0, 17.5, 24.5, 32.0],
      defaultRange: 3,
      accel: 28,
      turnRate: 2.25,
      weight: 0.9,
      radius: 1.8,
      unlocked: true,
      discovered: false,
    },
    {
      id: 'excavator',
      type: 'excavator',
      label: 'EXCAVATOR',
      toolName: 'dig boom',
      x: LANDMARKS.yard.x + 2,
      z: LANDMARKS.yard.z + 15,
      yaw: Math.PI * 0.35,
      ranges: [4.5, 7.5, 11.0, 14.0],
      defaultRange: 1,
      accel: 13,
      turnRate: 1.65,
      weight: 2.3,
      radius: 2.2,
      maxLoadTonnes: 8.0,
      unlocked: false,
    },
    {
      id: 'dirtbike',
      type: 'dirtbike',
      label: 'DIRT BIKE',
      toolName: 'moto turbo',
      x: LANDMARKS.yard.x - 12,
      z: LANDMARKS.yard.z + 6,
      yaw: Math.PI * 0.5,
      ranges: [11.0, 19.0, 27.0, 35.0],
      defaultRange: 3,
      accel: 34,
      turnRate: 2.9,
      weight: 0.4,
      radius: 1.1,
      unlocked: false,
    },
    {
      id: 'onfoot',
      type: 'onfoot',
      label: 'ON FOOT',
      toolName: 'scout',
      x: LANDMARKS.yard.x + 1,
      z: LANDMARKS.yard.z,
      yaw: 0,
      ranges: [7.2],
      defaultRange: 0,
      radius: 0.65,
      unlocked: true,
    },
  ];

  const fleet = specs.map((s) => {
    const v = new Vehicle(s, scene);
    v.pos.y = terrain.getHeight(v.pos.x, v.pos.z);
    v.spawnPos.y = v.pos.y;
    v.root.position.copy(v.pos);
    v.root.visible = v.unlocked && v.type !== 'onfoot';
    return v;
  });

  return fleet;
}
