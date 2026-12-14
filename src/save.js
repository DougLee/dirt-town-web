// Compact localStorage persistence for deformed terrain (192x192), swamp, conveyor, fleet & campaign!

import { SWAMP_INITIAL_WATER } from './constants.js';

const SAVE_KEY = 'dirt-town-web-save-v3';

function bytesToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

export function hasSavedGame() {
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}

export function clearSavedGame() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // ignore
  }
}

export function saveGameState(terrain, fleet, activeVehicle, gameState) {
  try {
    // Quantize terrain heights to Int16 (millimeter*5 precision = ~73KB for 192x192)
    const count = terrain.heights.length;
    const h16 = new Int16Array(count);
    for (let i = 0; i < count; i++) {
      h16[i] = Math.max(-32000, Math.min(32000, Math.round(terrain.heights[i] * 200)));
    }
    const hBytes = new Uint8Array(h16.buffer);

    const payload = {
      v: 3,
      ts: Date.now(),
      res: terrain.res,
      heightsB64: bytesToBase64(hBytes),
      matsB64: bytesToBase64(terrain.materials),
      swampWaterLevel: +terrain.swampWaterLevel.toFixed(3),
      swampDrained: Boolean(terrain.swampDrained),
      conveyorBuilt: Boolean(terrain.conveyorBuilt),
      felledTrees: terrain.trees
        .filter((t) => t.felled)
        .map((t) => [t.id, +t.fallDirX.toFixed(2), +t.fallDirZ.toFixed(2)]),
      boulder: terrain.boulder
        ? { x: +terrain.boulder.pos.x.toFixed(2), z: +terrain.boulder.pos.z.toFixed(2) }
        : null,
      activeVehicleId: activeVehicle.id,
      fleet: fleet.map((v) => ({
        id: v.id,
        x: +v.pos.x.toFixed(2),
        z: +v.pos.z.toFixed(2),
        yaw: +v.yaw.toFixed(3),
        unlocked: v.unlocked,
        discovered: v.discovered,
        loadTonnes: +v.loadTonnes.toFixed(2),
        loadMaterial: v.loadMaterial,
        rangeIndex: v.rangeIndex,
        compactorActive: Boolean(v.compactorActive),
        modConfig: v.modConfig ? { ...v.modConfig } : undefined,
      })),
      gameState: {
        money: +gameState.money.toFixed(2),
        dirtMoved: +gameState.dirtMoved.toFixed(2),
        treesFelled: gameState.treesFelled,
        crossedEastBank: gameState.crossedEastBank,
        gravelLoaded: +gameState.gravelLoaded.toFixed(2),
        gravelLaidAtFord: +gameState.gravelLaidAtFord.toFixed(2),
        sandLoaded: +gameState.sandLoaded.toFixed(2),
        sandHauled: +gameState.sandHauled.toFixed(2),
        azuriteHauled: +gameState.azuriteHauled.toFixed(2),
        roadCompacted: +(gameState.roadCompacted || 0).toFixed(1),
        foundTruck: gameState.foundTruck,
        riverJumped: gameState.riverJumped,
        boulderSummit: gameState.boulderSummit,
        boughtMachine: gameState.boughtMachine,
        swampDrained: Boolean(gameState.swampDrained),
        swampDrainPct: +(gameState.swampDrainPct || 0).toFixed(1),
        stuntRings: [...gameState.stuntRings],
        completedStages: [...gameState.completedStages],
        upgrades: { ...gameState.upgrades },
        bestJumpMeters: +gameState.bestJumpMeters.toFixed(1),
        weather: gameState.weather,
        contractsDone: gameState.contractsDone || 0,
        contractJumpBest: +(gameState.contractJumpBest || 0).toFixed(1),
        activeContract: gameState.activeContract ? { ...gameState.activeContract } : null,
        onboardingDone: Boolean(gameState.onboardingDone),
      },
    };

    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    return true;
  } catch (err) {
    console.warn('Dirt Town save failed:', err);
    return false;
  }
}

export function loadGameState(terrain, fleet, gameState) {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.v !== 3 || data.res !== terrain.res) return null;

    // Restore heights & materials
    const hBytes = base64ToBytes(data.heightsB64);
    const h16 = new Int16Array(hBytes.buffer);
    for (let i = 0; i < terrain.heights.length && i < h16.length; i++) {
      terrain.heights[i] = h16[i] / 200;
    }
    const mats = base64ToBytes(data.matsB64);
    terrain.materials.set(mats.subarray(0, terrain.materials.length));
    terrain._syncAllVertices();

    // Restore swamp drainage & conveyor structure
    terrain.setSwampState(
      data.swampWaterLevel ?? SWAMP_INITIAL_WATER,
      Boolean(data.swampDrained)
    );
    terrain.setConveyorBuilt(Boolean(data.conveyorBuilt));

    // Restore felled trees
    for (const [id, dx, dz] of data.felledTrees || []) {
      const t = terrain.trees[id];
      if (t) terrain.fellTree(t, dx, dz, true);
    }

    // Restore boulder
    if (data.boulder && terrain.boulder) {
      terrain.boulder.pos.x = data.boulder.x;
      terrain.boulder.pos.z = data.boulder.z;
      terrain.boulder.pos.y = terrain.getHeight(data.boulder.x, data.boulder.z) + terrain.boulder.radius * 0.85;
      terrain.boulder.mesh.position.copy(terrain.boulder.pos);
    }

    // Restore gameState
    Object.assign(gameState, data.gameState);
    if (!Array.isArray(gameState.stuntRings)) gameState.stuntRings = [];
    if (!Array.isArray(gameState.completedStages)) gameState.completedStages = [];
    gameState.upgrades = {
      engine_upgrade: false,
      mega_bed: false,
      road_compactor: false,
      auto_conveyor: false,
      ...(gameState.upgrades || {}),
    };
    if (gameState.upgrades.auto_conveyor) {
      terrain.setConveyorBuilt(true);
    }

    // Sync stunt ring visuals
    for (const id of gameState.stuntRings) {
      terrain.setStuntRingCollected(id, true);
    }

    // Restore fleet
    for (const sv of data.fleet || []) {
      const v = fleet.find((f) => f.id === sv.id);
      if (!v) continue;
      v.unlocked = sv.unlocked;
      v.discovered = sv.discovered;
      v.pos.x = sv.x;
      v.pos.z = sv.z;
      v.pos.y = terrain.getHeight(sv.x, sv.z);
      v.yaw = sv.yaw;
      v.rangeIndex = sv.rangeIndex ?? v.rangeIndex;
      v.loadTonnes = sv.loadTonnes || 0;
      v.loadMaterial = sv.loadMaterial ?? v.loadMaterial;
      v.compactorActive = Boolean(sv.compactorActive);
      if (sv.modConfig && typeof v.applyModConfig === 'function') {
        v.applyModConfig(sv.modConfig);
      }
      v.root.position.copy(v.pos);
      v.root.rotation.y = v.yaw;
      v.root.visible = v.unlocked && v.type !== 'onfoot';
      v._syncLoadVisual();
    }

    return data;
  } catch (err) {
    console.warn('Dirt Town load failed:', err);
    return null;
  }
}
