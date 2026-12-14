// Dirt Town Web — World Constants, Materials, 280m Flower Hill & 7-Stage Campaign

export const WORLD_SIZE = 280; // Vast 280m x 280m open sandbox!
export const GRID_RES = 192;   // 192x192 deformable vertices (~1.47m resolution)
export const CELL_SIZE = WORLD_SIZE / (GRID_RES - 1);
export const WATER_LEVEL = 0.0;
export const SWAMP_INITIAL_WATER = 1.45; // Perched murky bog water level above river

export const MAT = {
  GRASS: 0,
  DIRT: 1,
  MUD: 2,
  SAND: 3,
  GRAVEL: 4,
  ROCK: 5,
  AZURITE: 6,
  COMPACTED: 7,
};

export const MAT_INFO = {
  [MAT.GRASS]: {
    name: 'Topsoil',
    color: [0.46, 0.72, 0.23],
    grip: 0.92,
    repose: 0.55,
    pricePerTonne: 4,
    digResistance: 0.9,
  },
  [MAT.DIRT]: {
    name: 'Dirt',
    color: [0.76, 0.43, 0.21],
    grip: 0.85,
    repose: 0.52,
    pricePerTonne: 10,
    digResistance: 0.85,
  },
  [MAT.MUD]: {
    name: 'Wet Mud',
    color: [0.34, 0.20, 0.11],
    grip: 0.40,
    repose: 0.30,
    pricePerTonne: 5,
    digResistance: 0.7,
  },
  [MAT.SAND]: {
    name: 'Sand',
    color: [0.94, 0.79, 0.42],
    grip: 0.72,
    repose: 0.36,
    pricePerTonne: 10.02,
    digResistance: 0.65,
  },
  [MAT.GRAVEL]: {
    name: 'Gravel',
    color: [0.64, 0.66, 0.69],
    grip: 1.10,
    repose: 0.58,
    pricePerTonne: 20,
    digResistance: 0.95,
  },
  [MAT.ROCK]: {
    name: 'Bedrock',
    color: [0.56, 0.58, 0.60],
    grip: 0.95,
    repose: 1.4,
    pricePerTonne: 15,
    digResistance: 3.0,
  },
  [MAT.AZURITE]: {
    name: 'Azurite Ore',
    color: [0.14, 0.44, 0.99],
    grip: 0.88,
    repose: 0.62,
    pricePerTonne: 60,
    digResistance: 1.0,
  },
  [MAT.COMPACTED]: {
    name: 'Packed Road',
    color: [0.31, 0.33, 0.36],
    grip: 1.28,
    repose: 0.72,
    pricePerTonne: 12,
    digResistance: 1.45,
  },
};

// Winding Nordic river slicing through the 280m valley from North (-Z) to South (+Z)
export function riverCenterX(z) {
  return Math.sin(z * 0.026) * 22 + Math.cos(z * 0.011) * 8 - 4;
}

export function riverHalfWidth(z) {
  const fordPinch = Math.exp(-((z - 16) ** 2) / 260) * 1.8;
  const jumpPinch = Math.exp(-((z + 36) ** 2) / 220) * 1.4;
  return 8.6 - fordPinch - jumpPinch + Math.sin(z * 0.05) * 0.9;
}

export const LANDMARKS = {
  // West Bank (Base Camp & Quarries)
  yard: { x: -58, z: 22, label: 'Work Yard' },
  sandBay: { x: -72, z: -4, radius: 9.5, label: 'Sand Bay' },
  gravelQuarry: { x: -74, z: 54, radius: 16, label: 'Gravel Quarry' },
  azuriteVein: { x: -82, z: -66, radius: 15, label: 'Azurite Cliff' },

  // River Crossings
  ford: { x: 10, z: 16, radius: 12, label: 'River Ford' },
  jumpZone: { x: -12, z: -36, radius: 12, label: 'River Jump' },

  // East Bank (Wilderness, Sand Pit, Conveyor, Swamp & Hidden Pickup)
  sandPit: { x: 64, z: 26, radius: 20, label: 'Sand Pit' },
  sandConveyor: { x: 49, z: 20, radius: 6.2, label: 'Auto Conveyor' },
  hiddenTruck: { x: 84, z: -58, label: 'Hidden Pickup Hill' },
  swampBasin: { x: 62, z: 82, radius: 15, label: 'Mire Swamp' },
  swampChannel: { x: 42, z: 82, label: 'Swamp Berm' },

  // Boulder & Two-Ledge Hill (South-West Riverside)
  boulderStart: { x: -24, z: 68 },
  boulderHillTop: { x: -42, z: 96, radius: 9.2, label: 'Boulder Summit' },
};

// 5 Floating Stunt Rings across the 280m map for Red Pickup & Dirt Bike!
export const STUNT_RINGS = [
  { id: 0, x: -12, z: -36, yOffset: 3.4, rotY: Math.PI * 0.5, label: 'River Leap' },
  { id: 1, x: 42, z: -12, yOffset: 3.2, rotY: 0.3, label: 'East Ridge' },
  { id: 2, x: -34, z: -26, yOffset: 3.2, rotY: -0.5, label: 'Canyon Crest' },
  { id: 3, x: 34, z: 56, yOffset: 3.2, rotY: 0.8, label: 'South Dune' },
  { id: 4, x: -56, z: 76, yOffset: 3.6, rotY: -0.2, label: 'Quarry Rim' },
];

export const SHOP_ITEMS = [
  {
    id: 'excavator',
    kind: 'vehicle',
    name: 'Excavator',
    price: 600,
    desc: '360° slewing boom digger — excavates deep trenches & loads Haulers fast',
  },
  {
    id: 'dirtbike',
    kind: 'vehicle',
    name: 'Dirt Bike',
    price: 800,
    desc: 'Ultra-agile motocross bike with turbo boost for stunt rings & custom tracks',
  },
  {
    id: 'auto_conveyor',
    kind: 'structure',
    name: 'Auto Sand Conveyor',
    price: 700,
    desc: 'Installs an industrial conveyor at the Sand Pit that auto-loads parked Haulers at 2× speed',
  },
  {
    id: 'road_compactor',
    kind: 'upgrade',
    name: 'Road Compactor Mode',
    price: 450,
    desc: 'Unlocks [K] Compactor Roller on Dozer & Loader — packs dirt & mud into high-grip paved road',
  },
  {
    id: 'engine_upgrade',
    kind: 'upgrade',
    name: 'Turbo Diesel Kit',
    price: 400,
    desc: '+30% speed & hill-climbing torque across your entire heavy fleet',
  },
  {
    id: 'mega_bed',
    kind: 'upgrade',
    name: 'Mega Dump Bed (30t)',
    price: 500,
    desc: 'Upgrades Hauler capacity from 18t to 30t & Loader bucket to 8t',
  },
];

// 7-Stage Progressive Campaign with clear step-by-step guidance!
export const CAMPAIGN_STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: 'Pioneer Road',
    reward: 250,
    steps: [
      {
        id: 's1_doze',
        text: 'Lower Dozer blade [Q] & push dirt east',
        target: () => ({ x: -34, z: 20 }),
        vehicleHint: 'dozer',
        check: (st) => st.dirtMoved >= 6.0,
        progress: (st) => `${Math.min(6, st.dirtMoved).toFixed(1)} / 6 m³`,
      },
      {
        id: 's1_trees',
        text: 'Fell 3 pine trees blocking the ford road',
        target: () => ({ x: -16, z: 18 }),
        vehicleHint: 'dozer',
        check: (st) => st.treesFelled >= 3,
        progress: (st) => `${Math.min(3, st.treesFelled)} / 3`,
      },
      {
        id: 's1_cross',
        text: 'Cross the River Ford onto the East Bank',
        target: () => ({ x: LANDMARKS.ford.x + 12, z: LANDMARKS.ford.z }),
        vehicleHint: 'dozer',
        check: (st) => st.crossedEastBank,
        progress: (st) => (st.crossedEastBank ? 'Done' : 'Cross River'),
      },
    ],
  },
  {
    id: 'stage2',
    num: 2,
    title: 'Gravel Crossing',
    reward: 350,
    steps: [
      {
        id: 's2_scoop',
        text: 'Load Gravel at the SW Gravel Quarry (Loader [R] or Hauler [G])',
        target: () => LANDMARKS.gravelQuarry,
        vehicleHint: 'hauler',
        check: (st) => st.gravelLoaded >= 5.0,
        progress: (st) => `${Math.min(5, st.gravelLoaded).toFixed(1)} / 5 t`,
      },
      {
        id: 's2_lay',
        text: 'Dump Gravel onto the muddy River Ford ([R]/[T])',
        target: () => LANDMARKS.ford,
        vehicleHint: 'hauler',
        check: (st) => st.gravelLaidAtFord >= 4.0,
        progress: (st) => `${Math.min(4, st.gravelLaidAtFord).toFixed(1)} / 4 t`,
      },
    ],
  },
  {
    id: 'stage3',
    num: 3,
    title: 'Sand to the Bay (40t)',
    reward: 1000,
    steps: [
      {
        id: 's3_reach',
        text: 'Drive Hauler/Loader to East Golden Sand Pit & load Sand',
        target: () => LANDMARKS.sandPit,
        vehicleHint: 'hauler',
        check: (st) => st.sandLoaded >= 10.0 || st.sandHauled >= 40.0,
        progress: (st) => `${Math.min(10, st.sandLoaded).toFixed(1)} / 10 t`,
      },
      {
        id: 's3_deliver',
        text: 'Deliver 40 t of Sand into Sand Bay (hold [R] to tip bed)',
        target: () => LANDMARKS.sandBay,
        vehicleHint: 'hauler',
        check: (st) => st.sandHauled >= 40.0,
        progress: (st) => `${Math.min(40, st.sandHauled).toFixed(1)} / 40.0 t`,
      },
    ],
  },
  {
    id: 'stage4',
    num: 4,
    title: 'Hidden Truck & River Jump',
    reward: 800,
    steps: [
      {
        id: 's4_find',
        text: 'Scout NE Wooded Hilltop & enter Hidden Red Pickup [F]',
        target: () => LANDMARKS.hiddenTruck,
        vehicleHint: 'dozer',
        check: (st) => st.foundTruck,
        progress: (st) => (st.foundTruck ? 'Found!' : 'NE Hilltop'),
      },
      {
        id: 's4_jump',
        text: 'Hit Range [4] + [Shift] Boost & fly Red Pickup across the river!',
        target: () => LANDMARKS.jumpZone,
        vehicleHint: 'pickup',
        check: (st) => st.riverJumped,
        progress: (st) => (st.riverJumped ? 'Cleared!' : 'Launch!'),
      },
    ],
  },
  {
    id: 'stage5',
    num: 5,
    title: 'Boulder Summit',
    reward: 600,
    steps: [
      {
        id: 's5_push',
        text: 'Use Dozer Range [1-2] to push Giant Boulder onto Boulder Summit',
        target: () => LANDMARKS.boulderHillTop,
        vehicleHint: 'dozer',
        check: (st) => st.boulderSummit,
        progress: (st) => (st.boulderSummit ? 'Summit!' : 'Push Up'),
      },
    ],
  },
  {
    id: 'stage6',
    num: 6,
    title: 'Azurite Baron & Stunt King',
    reward: 1200,
    steps: [
      {
        id: 's6_shop',
        text: 'Buy Excavator ($600) or Dirt Bike ($800) in Shop',
        target: () => LANDMARKS.yard,
        vehicleHint: 'hauler',
        check: (st) => st.boughtMachine,
        progress: (st) => (st.boughtMachine ? 'Owned' : 'Open Shop'),
      },
      {
        id: 's6_azurite',
        text: 'Mine & deliver 20 t of Cobalt Azurite Ore ($60/t) from NW Cliff',
        target: () => LANDMARKS.azuriteVein,
        vehicleHint: 'hauler',
        check: (st) => st.azuriteHauled >= 20.0,
        progress: (st) => `${Math.min(20, st.azuriteHauled).toFixed(1)} / 20 t`,
      },
      {
        id: 's6_rings',
        text: 'Jump through all 5 Golden Stunt Rings (Pickup / Dirt Bike)',
        target: (st) => {
          const next = STUNT_RINGS.find((r) => !st.stuntRings.includes(r.id));
          return next ? { x: next.x, z: next.z } : LANDMARKS.yard;
        },
        vehicleHint: 'pickup',
        check: (st) => st.stuntRings.length >= STUNT_RINGS.length,
        progress: (st) => `${st.stuntRings.length} / ${STUNT_RINGS.length}`,
      },
    ],
  },
  {
    id: 'stage7',
    num: 7,
    title: 'Drain Mire Swamp',
    reward: 750,
    steps: [
      {
        id: 's7_drain',
        text: 'Dig a west trench from SE Mire Swamp to the river to drain the bog & expose Sunken Azurite!',
        target: () => LANDMARKS.swampChannel,
        vehicleHint: 'dozer',
        check: (st) => st.swampDrained,
        progress: (st) =>
          st.swampDrained
            ? 'Drained!'
            : st.swampDrainPct > 2
            ? `${Math.round(st.swampDrainPct)}% drained`
            : 'Cut Berm',
      },
    ],
  },
];

// Infinite Random Contract Generator (Post-Campaign & Side Jobs paying $350-$900)
export function generateRandomContract(state, prevKind = '') {
  const pool = [
    {
      kind: 'haul_sand',
      build: () => {
        const amt = 18 + Math.floor(Math.random() * 18); // 18-35t
        return {
          kind: 'haul_sand',
          title: `Haul ${amt}t Sand`,
          desc: `Deliver ${amt} t of Sand into Sand Bay`,
          reward: Math.round(360 + amt * 12),
          metric: 'sandHauled',
          start: state.sandHauled,
          target: amt,
          unit: 't',
          vehicleHint: 'hauler',
          targetLandmark: 'sandPit',
        };
      },
    },
    {
      kind: 'mine_azurite',
      build: () => {
        const amt = 10 + Math.floor(Math.random() * 11); // 10-20t
        return {
          kind: 'mine_azurite',
          title: `Mine ${amt}t Azurite`,
          desc: `Deliver ${amt} t of Azurite Ore to Sand Bay`,
          reward: Math.round(520 + amt * 18),
          metric: 'azuriteHauled',
          start: state.azuriteHauled,
          target: amt,
          unit: 't',
          vehicleHint: 'hauler',
          targetLandmark: 'azuriteVein',
        };
      },
    },
    {
      kind: 'big_jump',
      build: () => {
        const dist = 22 + Math.floor(Math.random() * 15); // 22-36m
        return {
          kind: 'big_jump',
          title: `Land a ${dist}m+ Jump`,
          desc: `Launch Red Pickup or Dirt Bike at least ${dist}m`,
          reward: Math.round(350 + (dist - 18) * 16),
          metric: 'contractJumpBest',
          start: 0,
          target: dist,
          unit: 'm',
          vehicleHint: 'pickup',
          targetLandmark: 'jumpZone',
        };
      },
    },
    {
      kind: 'fell_pines',
      build: () => {
        const count = 4 + Math.floor(Math.random() * 4); // 4-7 pines
        return {
          kind: 'fell_pines',
          title: `Fell ${count} Pines`,
          desc: `Clear ${count} standing Nordic pines with Dozer`,
          reward: Math.round(350 + count * 35),
          metric: 'treesFelled',
          start: state.treesFelled,
          target: count,
          unit: 'trees',
          vehicleHint: 'dozer',
          targetLandmark: 'ford',
        };
      },
    },
    {
      kind: 'move_dirt',
      build: () => {
        const vol = 16 + Math.floor(Math.random() * 20); // 16-35 m3
        return {
          kind: 'move_dirt',
          title: `Grade ${vol} m³ Earth`,
          desc: `Push & reshape ${vol} m³ of terrain with Dozer`,
          reward: Math.round(360 + vol * 9),
          metric: 'dirtMoved',
          start: state.dirtMoved,
          target: vol,
          unit: 'm³',
          vehicleHint: 'dozer',
          targetLandmark: 'yard',
        };
      },
    },
  ];

  if (state.upgrades?.road_compactor) {
    pool.push({
      kind: 'compact_road',
      build: () => {
        const cells = 18 + Math.floor(Math.random() * 18);
        return {
          kind: 'compact_road',
          title: `Pave ${cells}m Road`,
          desc: `Use [K] Road Compactor to pack ${cells}m of road`,
          reward: Math.round(420 + cells * 11),
          metric: 'roadCompacted',
          start: state.roadCompacted || 0,
          target: cells,
          unit: 'm',
          vehicleHint: 'dozer',
          targetLandmark: 'ford',
        };
      },
    });
  }

  const filtered = pool.filter((p) => p.kind !== prevKind);
  const pick = filtered[Math.floor(Math.random() * filtered.length)] || pool[0];
  const c = pick.build();
  c.id = `ctr_${Date.now().toString(36)}_${Math.floor(Math.random() * 999)}`;
  c.reward = Math.max(350, Math.min(900, c.reward));
  return c;
}

export function getContractProgress(contract, state) {
  if (!contract) return { current: 0, target: 1, done: false };
  if (contract.metric === 'contractJumpBest') {
    const cur = state.contractJumpBest || 0;
    return { current: cur, target: contract.target, done: cur >= contract.target };
  }
  const cur = Math.max(0, (state[contract.metric] || 0) - (contract.start || 0));
  return { current: cur, target: contract.target, done: cur >= contract.target };
}

// ==================== WORKSHOP MOD GARAGE (Dec 2026 Vehicle Mods Sandbox) ====================
export const WORKSHOP_ATTACHMENTS = [
  {
    id: 'bucket',
    name: 'Stock Tool',
    short: 'Stock',
    tomlTool: 'bucket',
    desc: 'Factory blade, scoop bucket, or bumper.',
  },
  {
    id: 'plow',
    name: 'Snow V-Plow',
    short: 'V-Plow',
    tomlTool: 'plow',
    desc: '4.4m angled V-plow — pushes dirt & fells pines on Dozer, Loader, Pickup & Hauler.',
  },
  {
    id: 'forks',
    name: 'Log & Pallet Forks',
    short: 'Forks',
    tomlTool: 'forks',
    desc: 'Heavy twin steel tines — 1.6x boulder push power & instant pine clearing.',
  },
  {
    id: 'jib',
    name: 'Crane Jib Boom',
    short: 'Crane Jib',
    tomlTool: 'jib',
    desc: 'Extended jib & winch hook — 1.5x scoop reach & faster material loading.',
  },
];

export const WORKSHOP_PAINTS = [
  { id: 'stock', name: 'Factory', hex: null, swatch: 'linear-gradient(135deg,#f4be16 50%,#d62d26 50%)' },
  { id: 'cat', name: 'CAT Yellow', hex: '#f4be16', swatch: '#f4be16' },
  { id: 'red', name: 'Signal Red', hex: '#d62d26', swatch: '#d62d26' },
  { id: 'orange', name: 'Plow Orange', hex: '#ff6e1a', swatch: '#ff6e1a' },
  { id: 'blue', name: 'Azurite Blue', hex: '#2563eb', swatch: '#2563eb' },
  { id: 'green', name: 'Forest Green', hex: '#1f8a4c', swatch: '#1f8a4c' },
  { id: 'carbon', name: 'Stealth Carbon', hex: '#2b313a', swatch: '#2b313a' },
];

export const WORKSHOP_PRESETS = [
  {
    id: 'snowplow-pickup',
    name: 'Snowplow Pickup',
    tag: 'V-Plow · Lifted 4x4',
    vehicle: 'pickup',
    attachment: 'plow',
    paint: '#ff6e1a',
    torque: 1.8,
    wheelScale: 1.35,
    capacityMult: 1.5,
  },
  {
    id: 'mega-loader',
    name: 'Mega Wheel Loader',
    tag: 'Crane Jib · 2.6x Cap',
    vehicle: 'loader',
    attachment: 'jib',
    paint: '#2563eb',
    torque: 1.7,
    wheelScale: 1.25,
    capacityMult: 2.6,
  },
  {
    id: 'forestry-dozer',
    name: 'Forestry Fork Dozer',
    tag: 'Log Forks · 1.6x Push',
    vehicle: 'dozer',
    attachment: 'forks',
    paint: '#1f8a4c',
    torque: 2.0,
    wheelScale: 1.15,
    capacityMult: 2.0,
  },
  {
    id: 'monster-hauler',
    name: 'Monster 6x6 Hauler',
    tag: '54t Bed · 1.45x Tires',
    vehicle: 'hauler',
    attachment: 'bucket',
    paint: '#d62d26',
    torque: 2.2,
    wheelScale: 1.45,
    capacityMult: 3.0,
  },
];

export const DEFAULT_MOD_CONFIG = {
  paint: null,
  attachment: 'bucket',
  torque: 1.0,
  wheelScale: 1.0,
  capacityMult: 1.0,
};

export function normalizeModConfig(raw) {
  const src = raw || {};
  const validAttach = ['bucket', 'plow', 'forks', 'jib'].includes(src.attachment) ? src.attachment : 'bucket';
  const validPaint = typeof src.paint === 'string' && /^#[0-9a-fA-F]{6}$/.test(src.paint) ? src.paint.toLowerCase() : null;
  const torque = Math.max(1.0, Math.min(2.5, Math.round((Number(src.torque) || 1.0) * 20) / 20));
  const wheelScale = Math.max(1.0, Math.min(1.6, Math.round((Number(src.wheelScale) || 1.0) * 20) / 20));
  const capacityMult = Math.max(1.0, Math.min(3.0, Math.round((Number(src.capacityMult) || 1.0) * 10) / 10));
  return { paint: validPaint, attachment: validAttach, torque, wheelScale, capacityMult };
}

// Compact URL-safe token: v=pickup~a=plow~p=ff6e1a~t=1.8~w=1.35~c=1.5
export function encodeModShareToken(vehicleId, modCfg) {
  const m = normalizeModConfig(modCfg);
  const parts = [
    `v=${encodeURIComponent(vehicleId || 'dozer')}`,
    `a=${m.attachment}`,
    m.paint ? `p=${m.paint.slice(1)}` : '',
    m.torque !== 1 ? `t=${m.torque}` : '',
    m.wheelScale !== 1 ? `w=${m.wheelScale}` : '',
    m.capacityMult !== 1 ? `c=${m.capacityMult}` : '',
  ].filter(Boolean);
  return parts.join('~');
}

export function decodeModShareToken(token) {
  if (!token || typeof token !== 'string') return null;
  const out = { vehicle: null, paint: null, attachment: 'bucket', torque: 1.0, wheelScale: 1.0, capacityMult: 1.0 };
  for (const part of token.split('~')) {
    const [k, v] = part.split('=');
    if (!k || !v) continue;
    if (k === 'v' && ['dozer', 'loader', 'hauler', 'pickup', 'excavator', 'dirtbike'].includes(v)) out.vehicle = v;
    else if (k === 'a') out.attachment = v;
    else if (k === 'p' && /^[0-9a-fA-F]{6}$/.test(v)) out.paint = `#${v.toLowerCase()}`;
    else if (k === 't') out.torque = Number(v);
    else if (k === 'w') out.wheelScale = Number(v);
    else if (k === 'c') out.capacityMult = Number(v);
  }
  return {
    vehicle: out.vehicle || 'pickup',
    config: normalizeModConfig(out),
  };
}

export function buildModToml(vehicleId, vehicleLabel, modCfg) {
  const m = normalizeModConfig(modCfg);
  const slug = `${vehicleId || 'machine'}_${m.attachment}_custom`;
  const paintHex = m.paint || (vehicleId === 'pickup' ? '#d62d26' : '#f4be16');
  const reqBlock =
    m.attachment !== 'bucket'
      ? `\n[[requires]]\nid = "dirt_town.attachment_${m.attachment}"\n`
      : '';
  return `[mod]\nid = "${slug}"\nname = "Custom ${vehicleLabel || 'Machine'} (${m.attachment})"\nmax_size_mb = 256\n${reqBlock}
[vehicle]\nbase = "${vehicleId || 'dozer'}"\nlivery_hex = "${paintHex}"\ntorque_mult = ${m.torque.toFixed(2)}\nwheel_scale = ${m.wheelScale.toFixed(2)}\ncapacity_mult = ${m.capacityMult.toFixed(1)}\n
[bracket]\nstart_tool = "${m.attachment}"\nhooks = ["quick_coupler", "tow_ring"]`;
}
