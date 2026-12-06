import * as THREE from 'three';
import {
  WORLD_SIZE,
  GRID_RES,
  CELL_SIZE,
  WATER_LEVEL,
  SWAMP_INITIAL_WATER,
  MAT,
  MAT_INFO,
  LANDMARKS,
  STUNT_RINGS,
  riverCenterX,
  riverHalfWidth,
} from './constants.js';
import { toonMat, addInkOutline, createOutlinedBox, createOutlinedCyl } from './toon.js';

function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x, z) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = x - xi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi);
  const b = hash2(xi + 1, zi);
  const c = hash2(xi, zi + 1);
  const d = hash2(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x, z, octaves = 4) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += valueNoise(x * freq, z * freq) * amp;
    freq *= 2.02;
    amp *= 0.48;
  }
  return val;
}

export class TerrainSystem {
  constructor(scene) {
    this.scene = scene;
    this.res = GRID_RES;
    this.size = WORLD_SIZE;
    this.half = WORLD_SIZE * 0.5;
    this.cell = CELL_SIZE;
    const count = this.res * this.res;

    this.heights = new Float32Array(count);
    this.baseRock = new Float32Array(count);
    this.materials = new Uint8Array(count);
    this.rutWear = new Float32Array(count);
    this.colorJitter = new Float32Array(count);

    this.dirty = false;
    this.dirtyMinI = 0;
    this.dirtyMaxI = this.res - 1;
    this.dirtyMinJ = 0;
    this.dirtyMaxJ = this.res - 1;

    this.trees = [];
    this.stuntRingMeshes = [];
    this.boulder = null;
    this.waterMesh = null;
    this.waterTex = null;
    this.bayRing = null;
    this.waypointBeacon = null;

    // Grass tufts uniform for wind sway
    this.grassUniforms = { uTime: { value: 0 } };

    // Interactive Mire Swamp Drainage state
    this.swampWaterLevel = SWAMP_INITIAL_WATER;
    this.swampDrained = false;
    this.swampDrainBreach = null;
    this.swampCheckTimer = 0;
    this.swampWaterMesh = null;
    this.swampWaterTex = null;
    this.swampDepositGroup = null;

    // Auto Sand Conveyor structure (Shop unlockable)
    this.conveyorBuilt = false;
    this.conveyorGroup = null;
    this.conveyorBeltTex = null;
    this.conveyorChutePos = new THREE.Vector3(LANDMARKS.sandConveyor.x, 0, LANDMARKS.sandConveyor.z);

    this._initTerrainData();
    this._buildTerrainMesh();
    this._buildWater();
    this._buildSwamp();
    this._buildLandmarks();
    this._buildConveyor();
    this._buildStuntRings();
    this._buildWaypointBeacon();
    this._buildTrees();
    this._buildGrassTufts();
    this._buildWildflowers();
    this._buildBoulder();
  }

  idx(i, j) {
    return j * this.res + i;
  }

  worldToGrid(wx, wz) {
    return [(wx + this.half) / this.cell, (wz + this.half) / this.cell];
  }

  gridToWorld(i, j) {
    return [i * this.cell - this.half, j * this.cell - this.half];
  }

  _initTerrainData() {
    for (let j = 0; j < this.res; j++) {
      for (let i = 0; i < this.res; i++) {
        const k = this.idx(i, j);
        const [wx, wz] = this.gridToWorld(i, j);
        this.colorJitter[k] = (hash2(i * 1.7, j * 2.3) - 0.5) * 0.09;
        this.rutWear[k] = 0;

        // Expansive rolling Nordic hills across 280m
        let h = 3.2 + (fbm(wx * 0.015 + 3.1, wz * 0.015 + 7.4, 4) - 0.5) * 11.5;

        // Scenic mountain rim around outer borders
        const edgeDist = Math.max(Math.abs(wx), Math.abs(wz));
        if (edgeDist > 114) {
          const t = (edgeDist - 114) / 26;
          h += t * t * 22;
        }

        // Flatten West Construction Yard & Sand Bay nicely
        const dYard = Math.hypot(wx - LANDMARKS.yard.x, wz - LANDMARKS.yard.z);
        if (dYard < 28) {
          const t = Math.max(0, 1 - dYard / 28);
          const s = t * t * (3 - 2 * t);
          h = h * (1 - s) + 2.6 * s;
        }
        const dBay = Math.hypot(wx - LANDMARKS.sandBay.x, wz - LANDMARKS.sandBay.z);
        if (dBay < 18) {
          const t = Math.max(0, 1 - dBay / 18);
          const s = t * t * (3 - 2 * t);
          h = h * (1 - s) + 2.6 * s;
        }

        // Two-Ledge Boulder Hill (iconic Dirt Town challenge!)
        const dHill = Math.hypot(wx - LANDMARKS.boulderHillTop.x, wz - LANDMARKS.boulderHillTop.z);
        let isBoulderLedge = false;
        if (dHill < 32) {
          const t = Math.max(0, 1 - dHill / 32);
          const smoothTop = Math.min(1, Math.max(0, 1 - dHill / 11));
          const hillH = 10.2 * (t * t * (3 - 2 * t)) + smoothTop * 2.0;
          h = Math.max(h, 2.5 + hillH);
          if (dHill < 9.5) {
            h = 11.4;
          } else if (dHill < 23 && wz < LANDMARKS.boulderHillTop.z + 4 && wx > LANDMARKS.boulderHillTop.x - 6) {
            if (dHill > 15.5 && dHill < 19.2) h = Math.min(h, 6.2);
            if (dHill > 10.2 && dHill < 13.8) h = Math.min(h, 8.8);
            isBoulderLedge = true;
          }
        }

        // Flatten Boulder starting pad
        const dBStart = Math.hypot(wx - LANDMARKS.boulderStart.x, wz - LANDMARKS.boulderStart.z);
        if (dBStart < 11) {
          const t = Math.max(0, 1 - dBStart / 11);
          h = h * (1 - t * 0.85) + 2.6 * (t * 0.85);
        }

        // NE Wooded Hilltop for Hidden Red Pickup Truck
        const dTruckHill = Math.hypot(wx - LANDMARKS.hiddenTruck.x, wz - LANDMARKS.hiddenTruck.z);
        if (dTruckHill < 26) {
          const t = Math.max(0, 1 - dTruckHill / 26);
          const s = t * t * (3 - 2 * t);
          h = Math.max(h, 3.0 + s * 8.5);
          if (dTruckHill < 8.5) h = 11.2;
        }

        // NW Azurite Rock Cliff Quarry
        const dAzu = Math.hypot(wx - LANDMARKS.azuriteVein.x, wz - LANDMARKS.azuriteVein.z);
        if (dAzu < 22) {
          const t = Math.max(0, 1 - dAzu / 22);
          h += t * 5.2;
        }

        // East Golden Sand Pit (sweeping dunes!)
        const dSand = Math.hypot(wx - LANDMARKS.sandPit.x, wz - LANDMARKS.sandPit.z);
        if (dSand < LANDMARKS.sandPit.radius + 7) {
          const t = Math.max(0, 1 - dSand / (LANDMARKS.sandPit.radius + 7));
          const dune = 2.6 + Math.sin(wx * 0.16) * 1.1 + Math.cos(wz * 0.14) * 0.8;
          h = h * (1 - t * 0.78) + dune * (t * 0.78);
        }
        // Flat loading pad for Auto Conveyor at West Sand Pit edge
        const dConv = Math.hypot(wx - LANDMARKS.sandConveyor.x, wz - LANDMARKS.sandConveyor.z);
        if (dConv < 8.5) {
          const t = Math.max(0, 1 - dConv / 8.5);
          const s = t * t * (3 - 2 * t);
          h = h * (1 - s) + 2.3 * s;
        }

        // SW Gravel Quarry
        const dGravel = Math.hypot(wx - LANDMARKS.gravelQuarry.x, wz - LANDMARKS.gravelQuarry.z);
        if (dGravel < LANDMARKS.gravelQuarry.radius + 5) {
          const t = Math.max(0, 1 - dGravel / (LANDMARKS.gravelQuarry.radius + 5));
          h = h * (1 - t * 0.75) + 2.8 * (t * 0.75);
        }

        // SE Mire Swamp Basin (perched bog hollow held back by a diggable west berm!)
        const dSwamp = Math.hypot(wx - LANDMARKS.swampBasin.x, wz - LANDMARKS.swampBasin.z);
        if (dSwamp < LANDMARKS.swampBasin.radius + 11) {
          if (dSwamp < LANDMARKS.swampBasin.radius - 1.5) {
            const inner = Math.max(0, 1 - dSwamp / (LANDMARKS.swampBasin.radius - 1.5));
            const targetFloor = 0.25 - inner * 0.65; // center at -0.40, rim edge at 0.25
            h = targetFloor;
          } else {
            // Natural containing earthen rim at ~2.15m holding back the perched bog water (1.45m)
            const rimT = 1 - Math.abs(dSwamp - (LANDMARKS.swampBasin.radius + 2.5)) / 8.5;
            const clampRim = Math.max(0, Math.min(1, rimT));
            const s = clampRim * clampRim * (3 - 2 * clampRim);
            h = h * (1 - s * 0.85) + 2.25 * (s * 0.85);
          }
        }
        // Diggable west drainage saddle between Mire Swamp and River
        const dSaddle = this._distToSegment(
          wx, wz,
          LANDMARKS.swampBasin.x - 14, LANDMARKS.swampBasin.z,
          29, LANDMARKS.swampBasin.z
        );
        if (dSaddle < 6.5 && dSwamp >= LANDMARKS.swampBasin.radius - 1.5) {
          const t = Math.max(0, 1 - dSaddle / 6.5);
          const s = t * t * (3 - 2 * t);
          // Low ~1.95m berm easy to trench through with Dozer or Excavator
          h = h * (1 - s * 0.82) + 1.92 * (s * 0.82);
        }

        // Natural starter launch lip at East side of River Jump Zone (can be boosted higher by Dozer!)
        const rxJump = riverCenterX(LANDMARKS.jumpZone.z);
        const rwJump = riverHalfWidth(LANDMARKS.jumpZone.z);
        const jumpLipX = rxJump + rwJump + 4.5;
        const dJumpLip = Math.hypot((wx - jumpLipX) * 0.7, wz - LANDMARKS.jumpZone.z);
        if (dJumpLip < 8.5) {
          const t = Math.max(0, 1 - dJumpLip / 8.5);
          const rampSlope = Math.max(0, Math.min(1, (jumpLipX + 6 - wx) / 9));
          h = Math.max(h, 1.8 + t * rampSlope * 3.4);
        }

        // Carve Winding Nordic River
        const rx = riverCenterX(wz);
        const rw = riverHalfWidth(wz);
        const rDist = Math.abs(wx - rx);
        if (rDist < rw + 10) {
          const bankT = Math.max(0, 1 - rDist / (rw + 10));
          const smoothBank = bankT * bankT * (3 - 2 * bankT);
          const isFord = Math.exp(-((wz - LANDMARKS.ford.z) ** 2) / 190);
          const bedDepth = -2.1 + isFord * 1.55; // Shallow driveable ford!
          if (rDist < rw) {
            const inner = 1 - (rDist / rw) ** 2;
            h = Math.min(h, 1.0 * (1 - inner) + bedDepth * inner);
          } else {
            const target = 2.4 * (1 - smoothBank) + 0.65 * smoothBank;
            h = h * (1 - smoothBank * 0.82) + target * (smoothBank * 0.82);
          }
        }

        // Assign Material Layers
        let mat = MAT.GRASS;
        if ((rDist < rw + 3.8 && h < 1.5) || dSwamp < LANDMARKS.swampBasin.radius + 1.0) {
          mat = MAT.MUD;
        } else if (dSand < LANDMARKS.sandPit.radius) {
          mat = MAT.SAND;
        } else if (dGravel < LANDMARKS.gravelQuarry.radius) {
          mat = MAT.GRAVEL;
        } else if (dAzu < LANDMARKS.azuriteVein.radius) {
          mat = dAzu < 8.2 ? MAT.AZURITE : MAT.ROCK;
        } else if (dBay < 11.5 || dYard < 13) {
          mat = MAT.GRAVEL;
        } else if (isBoulderLedge || dJumpLip < 7.5 || dSaddle < 4.5) {
          mat = MAT.DIRT;
        } else if (edgeDist > 122) {
          mat = MAT.ROCK;
        } else {
          // Dirt track hint from Yard to River Ford
          const toFord = this._distToSegment(
            wx, wz,
            LANDMARKS.yard.x, LANDMARKS.yard.z,
            LANDMARKS.ford.x - 10, LANDMARKS.ford.z
          );
          if (toFord < 4.4) {
            mat = MAT.DIRT;
            h = h * 0.6 + 2.4 * 0.4;
          }
        }

        this.heights[k] = h;
        this.baseRock[k] = h - 5.2;
        this.materials[k] = mat;
      }
    }
  }

  _distToSegment(px, pz, ax, az, bx, bz) {
    const dx = bx - ax;
    const dz = bz - az;
    const l2 = dx * dx + dz * dz;
    if (l2 === 0) return Math.hypot(px - ax, pz - az);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  }

  _buildTerrainMesh() {
    const geo = new THREE.PlaneGeometry(this.size, this.size, this.res - 1, this.res - 1);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.geometry = geo;
    this._syncAllVertices();

    const texCanvas = document.createElement('canvas');
    texCanvas.width = 128;
    texCanvas.height = 128;
    const tctx = texCanvas.getContext('2d');
    tctx.fillStyle = '#e8e8e8';
    tctx.fillRect(0, 0, 128, 128);
    for (let p = 0; p < 900; p++) {
      const px = hash2(p, 3.1) * 128;
      const py = hash2(p, 9.7) * 128;
      const sz = 1 + hash2(p, 5.2) * 3.2;
      const v = Math.floor(205 + hash2(p, 7.9) * 50);
      tctx.fillStyle = `rgb(${v},${v},${v})`;
      tctx.fillRect(px, py, sz, sz);
    }
    const detailTex = new THREE.CanvasTexture(texCanvas);
    detailTex.wrapS = THREE.RepeatWrapping;
    detailTex.wrapT = THREE.RepeatWrapping;
    detailTex.repeat.set(64, 64);

    const terrainMat = new THREE.MeshLambertMaterial({
      vertexColors: true,
      map: detailTex,
    });

    this.mesh = new THREE.Mesh(geo, terrainMat);
    this.mesh.receiveShadow = true;
    this.mesh.castShadow = false;
    this.scene.add(this.mesh);
  }

  _computeNormalY(i, j) {
    const im = Math.max(0, i - 1);
    const ip = Math.min(this.res - 1, i + 1);
    const jm = Math.max(0, j - 1);
    const jp = Math.min(this.res - 1, j + 1);
    const nx = this.heights[this.idx(im, j)] - this.heights[this.idx(ip, j)];
    const ny = this.cell * 2;
    const nz = this.heights[this.idx(i, jm)] - this.heights[this.idx(i, jp)];
    return ny / Math.hypot(nx, ny, nz);
  }

  _computeVertexColor(k, i, j, outArr, offset, nyHint = null) {
    const matId = this.materials[k];
    const info = MAT_INFO[matId] || MAT_INFO[MAT.DIRT];
    const jitter = this.colorJitter[k];
    const wear = this.rutWear[k];
    const h = this.heights[k];

    let r = info.color[0] + jitter;
    let g = info.color[1] + jitter * 0.9;
    let b = info.color[2] + jitter * 0.7;

    // Auto-tint steep slopes (normal.y < 0.78) toward exposed grey rock cliff faces!
    const ny = nyHint !== null ? nyHint : this._computeNormalY(i, j);
    if (ny < 0.78 && matId !== MAT.AZURITE && matId !== MAT.ROCK && matId !== MAT.COMPACTED) {
      const cliffT = Math.min(1, (0.78 - ny) / 0.24);
      const rockR = 0.51 + jitter * 0.5;
      const rockG = 0.53 + jitter * 0.5;
      const rockB = 0.56 + jitter * 0.5;
      r = r * (1 - cliffT) + rockR * cliffT;
      g = g * (1 - cliffT) + rockG * cliffT;
      b = b * (1 - cliffT) + rockB * cliffT;
    }

    if (h < WATER_LEVEL + 0.55) {
      const wet = Math.max(0, Math.min(1, (WATER_LEVEL + 0.55 - h) / 1.1));
      r *= 1 - wet * 0.28;
      g *= 1 - wet * 0.28;
      b *= 1 - wet * 0.22;
    }

    if (wear > 0.01 && matId !== MAT.COMPACTED) {
      const w = Math.min(1, wear);
      r = r * (1 - w * 0.35) + 0.38 * (w * 0.35);
      g = g * (1 - w * 0.35) + 0.22 * (w * 0.35);
      b = b * (1 - w * 0.35) + 0.12 * (w * 0.35);
    }

    if (matId === MAT.GRASS && h > 5.5 && ny >= 0.78) {
      const boost = Math.min(0.11, (h - 5.5) * 0.011);
      r += boost;
      g += boost * 0.9;
    }

    outArr[offset] = Math.max(0, Math.min(1, r));
    outArr[offset + 1] = Math.max(0, Math.min(1, g));
    outArr[offset + 2] = Math.max(0, Math.min(1, b));
  }

  _syncAllVertices() {
    const pos = this.geometry.attributes.position.array;
    const col = this.geometry.attributes.color.array;
    for (let j = 0; j < this.res; j++) {
      for (let i = 0; i < this.res; i++) {
        const k = this.idx(i, j);
        pos[k * 3 + 1] = this.heights[k];
        this._computeVertexColor(k, i, j, col, k * 3);
      }
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.computeVertexNormals();
  }

  _markDirty(i0, j0, i1, j1) {
    const minI = Math.max(0, i0);
    const maxI = Math.min(this.res - 1, i1);
    const minJ = Math.max(0, j0);
    const maxJ = Math.min(this.res - 1, j1);
    if (!this.dirty) {
      this.dirty = true;
      this.dirtyMinI = minI;
      this.dirtyMaxI = maxI;
      this.dirtyMinJ = minJ;
      this.dirtyMaxJ = maxJ;
    } else {
      this.dirtyMinI = Math.min(this.dirtyMinI, minI);
      this.dirtyMaxI = Math.max(this.dirtyMaxI, maxI);
      this.dirtyMinJ = Math.min(this.dirtyMinJ, minJ);
      this.dirtyMaxJ = Math.max(this.dirtyMaxJ, maxJ);
    }
  }

  flushUpdates() {
    if (!this.dirty) return;
    const pos = this.geometry.attributes.position.array;
    const col = this.geometry.attributes.color.array;
    const norm = this.geometry.attributes.normal.array;

    const i0 = Math.max(0, this.dirtyMinI - 1);
    const i1 = Math.min(this.res - 1, this.dirtyMaxI + 1);
    const j0 = Math.max(0, this.dirtyMinJ - 1);
    const j1 = Math.min(this.res - 1, this.dirtyMaxJ + 1);

    const twoCell = this.cell * 2;
    for (let j = j0; j <= j1; j++) {
      const jm = Math.max(0, j - 1);
      const jp = Math.min(this.res - 1, j + 1);
      for (let i = i0; i <= i1; i++) {
        const im = Math.max(0, i - 1);
        const ip = Math.min(this.res - 1, i + 1);
        const k = this.idx(i, j);
        pos[k * 3 + 1] = this.heights[k];

        const hL = this.heights[this.idx(im, j)];
        const hR = this.heights[this.idx(ip, j)];
        const hU = this.heights[this.idx(i, jm)];
        const hD = this.heights[this.idx(i, jp)];
        const nx = hL - hR;
        const ny = twoCell;
        const nz = hU - hD;
        const inv = 1 / Math.hypot(nx, ny, nz);
        const k3 = k * 3;
        norm[k3] = nx * inv;
        norm[k3 + 1] = ny * inv;
        norm[k3 + 2] = nz * inv;

        this._computeVertexColor(k, i, j, col, k3, ny * inv);
      }
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
    this.dirty = false;
  }

  getHeight(wx, wz) {
    const [gx, gz] = this.worldToGrid(wx, wz);
    const i = Math.max(0, Math.min(this.res - 2, Math.floor(gx)));
    const j = Math.max(0, Math.min(this.res - 2, Math.floor(gz)));
    const fx = Math.max(0, Math.min(1, gx - i));
    const fz = Math.max(0, Math.min(1, gz - j));
    const h00 = this.heights[this.idx(i, j)];
    const h10 = this.heights[this.idx(i + 1, j)];
    const h01 = this.heights[this.idx(i, j + 1)];
    const h11 = this.heights[this.idx(i + 1, j + 1)];
    const h0 = h00 + (h10 - h00) * fx;
    const h1 = h01 + (h11 - h01) * fx;
    return h0 + (h1 - h0) * fz;
  }

  getNormal(wx, wz, target = new THREE.Vector3()) {
    const eps = this.cell * 0.75;
    const hL = this.getHeight(wx - eps, wz);
    const hR = this.getHeight(wx + eps, wz);
    const hU = this.getHeight(wx, wz - eps);
    const hD = this.getHeight(wx, wz + eps);
    target.set(hL - hR, 2 * eps, hU - hD).normalize();
    return target;
  }

  getMaterialAt(wx, wz) {
    const [gx, gz] = this.worldToGrid(wx, wz);
    const i = Math.max(0, Math.min(this.res - 1, Math.round(gx)));
    const j = Math.max(0, Math.min(this.res - 1, Math.round(gz)));
    return this.materials[this.idx(i, j)];
  }

  isInWater(wx, wz) {
    const h = this.getHeight(wx, wz);
    if (h < WATER_LEVEL - 0.08) return true;
    if (!this.swampDrained && this.swampWaterLevel > 0.05) {
      const dSwamp = Math.hypot(wx - LANDMARKS.swampBasin.x, wz - LANDMARKS.swampBasin.z);
      if (dSwamp < LANDMARKS.swampBasin.radius && h < this.swampWaterLevel - 0.06) {
        return true;
      }
    }
    return false;
  }

  pushDirt(wx, wz, dirX, dirZ, bladeHalfWidth, bladeY, strength = 1.0) {
    const perpX = -dirZ;
    const perpZ = dirX;
    let movedVolume = 0;
    let dominantMat = MAT.DIRT;
    let minI = this.res, maxI = 0, minJ = this.res, maxJ = 0;

    const samples = 5;
    for (let s = 0; s < samples; s++) {
      const frac = (s / (samples - 1)) * 2 - 1;
      const sx = wx + perpX * frac * bladeHalfWidth;
      const sz = wz + perpZ * frac * bladeHalfWidth;
      const [gx, gz] = this.worldToGrid(sx, sz);
      const i = Math.round(gx);
      const j = Math.round(gz);
      if (i < 2 || i >= this.res - 2 || j < 2 || j >= this.res - 2) continue;

      const k = this.idx(i, j);
      const curH = this.heights[k];
      const cut = curH - bladeY;

      if (cut > 0.02) {
        const res = MAT_INFO[this.materials[k]]?.digResistance || 1;
        const maxCut = Math.min(cut, (0.32 * strength) / res);
        const newH = Math.max(this.baseRock[k], curH - maxCut);
        const actualCut = curH - newH;
        if (actualCut > 0.005) {
          this.heights[k] = newH;
          if (this.materials[k] === MAT.GRASS) this.materials[k] = MAT.DIRT;
          dominantMat = this.materials[k];
          this.rutWear[k] = Math.min(1, this.rutWear[k] + 0.35);
          movedVolume += actualCut;

          const aheadDist = 1.95;
          const spill = frac * 0.3;
          const dx = sx + dirX * aheadDist + perpX * spill;
          const dz = sz + dirZ * aheadDist + perpZ * spill;
          const [dgx, dgz] = this.worldToGrid(dx, dz);
          const di = Math.max(2, Math.min(this.res - 3, Math.round(dgx)));
          const dj = Math.max(2, Math.min(this.res - 3, Math.round(dgz)));
          const dk = this.idx(di, dj);
          this.heights[dk] += actualCut * 0.94;
          if (this.materials[dk] === MAT.GRASS || this.materials[dk] === MAT.MUD) {
            this.materials[dk] = dominantMat === MAT.GRASS ? MAT.DIRT : dominantMat;
          }
          minI = Math.min(minI, i, di);
          maxI = Math.max(maxI, i, di);
          minJ = Math.min(minJ, j, dj);
          maxJ = Math.max(maxJ, j, dj);
        }
      }
    }

    if (movedVolume > 0.005) {
      this._relaxArea(minI - 2, minJ - 2, maxI + 2, maxJ + 2, 1);
      this._markDirty(minI - 3, minJ - 3, maxI + 3, maxJ + 3);
    }

    return { movedVolume, material: dominantMat };
  }

  compactRoad(wx, wz, radius = 2.6) {
    const [cgx, cgz] = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cell);
    const i0 = Math.max(2, Math.floor(cgx) - rCells);
    const i1 = Math.min(this.res - 3, Math.ceil(cgx) + rCells);
    const j0 = Math.max(2, Math.floor(cgz) - rCells);
    const j1 = Math.min(this.res - 3, Math.ceil(cgz) + rCells);

    // Compute local mean height to gently grade & smooth the compacted road
    let sumH = 0;
    let cnt = 0;
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const [vx, vz] = this.gridToWorld(i, j);
        if (Math.hypot(vx - wx, vz - wz) <= radius) {
          sumH += this.heights[this.idx(i, j)];
          cnt++;
        }
      }
    }
    const meanH = cnt > 0 ? sumH / cnt : this.getHeight(wx, wz);

    let newlyCompacted = 0;
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const [vx, vz] = this.gridToWorld(i, j);
        const dist = Math.hypot(vx - wx, vz - wz);
        if (dist > radius) continue;
        const k = this.idx(i, j);
        const mat = this.materials[k];
        if (mat === MAT.ROCK || mat === MAT.AZURITE) continue;
        const falloff = 1 - dist / radius;
        // Smooth bumps slightly toward mean height
        this.heights[k] = this.heights[k] * (1 - falloff * 0.25) + meanH * (falloff * 0.25);
        this.rutWear[k] = 0;
        if (mat !== MAT.COMPACTED) {
          this.materials[k] = MAT.COMPACTED;
          newlyCompacted++;
        }
      }
    }

    this._markDirty(i0 - 2, j0 - 2, i1 + 2, j1 + 2);
    return newlyCompacted;
  }

  scoopDirt(wx, wz, radius = 2.4, maxTake = 0.72) {
    const [cgx, cgz] = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cell);
    const i0 = Math.max(2, Math.floor(cgx) - rCells);
    const i1 = Math.min(this.res - 3, Math.ceil(cgx) + rCells);
    const j0 = Math.max(2, Math.floor(cgz) - rCells);
    const j1 = Math.min(this.res - 3, Math.ceil(cgz) + rCells);

    let totalTaken = 0;
    const matCounts = {};

    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const [vx, vz] = this.gridToWorld(i, j);
        const dist = Math.hypot(vx - wx, vz - wz);
        if (dist > radius) continue;
        const falloff = 1 - (dist / radius) ** 2;
        const k = this.idx(i, j);
        const matId = this.materials[k];
        const resist = MAT_INFO[matId]?.digResistance || 1;
        const take = (maxTake * falloff * 0.26) / resist;
        const newH = Math.max(this.baseRock[k], this.heights[k] - take);
        const taken = this.heights[k] - newH;
        if (taken > 0.001) {
          this.heights[k] = newH;
          if (matId === MAT.GRASS) this.materials[k] = MAT.DIRT;
          const effMat = matId === MAT.GRASS ? MAT.DIRT : matId;
          matCounts[effMat] = (matCounts[effMat] || 0) + taken;
          totalTaken += taken;
        }
      }
    }

    let bestMat = MAT.DIRT;
    let bestAmt = -1;
    for (const [m, amt] of Object.entries(matCounts)) {
      if (amt > bestAmt) {
        bestAmt = amt;
        bestMat = Number(m);
      }
    }

    if (totalTaken > 0.005) {
      this._relaxArea(i0 - 1, j0 - 1, i1 + 1, j1 + 1, 2);
      this._markDirty(i0 - 2, j0 - 2, i1 + 2, j1 + 2);
    }

    return { volume: totalTaken, material: bestMat };
  }

  dumpDirt(wx, wz, radius = 2.8, amount = 0.9, material = MAT.DIRT) {
    const [cgx, cgz] = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cell);
    const i0 = Math.max(2, Math.floor(cgx) - rCells);
    const i1 = Math.min(this.res - 3, Math.ceil(cgx) + rCells);
    const j0 = Math.max(2, Math.floor(cgz) - rCells);
    const j1 = Math.min(this.res - 3, Math.ceil(cgz) + rCells);

    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const [vx, vz] = this.gridToWorld(i, j);
        const dist = Math.hypot(vx - wx, vz - wz);
        if (dist > radius) continue;
        const falloff = 1 - (dist / radius) ** 2;
        const k = this.idx(i, j);
        this.heights[k] += amount * falloff * 0.28;
        if (falloff > 0.22) {
          this.materials[k] = material;
          this.rutWear[k] = 0;
        }
      }
    }

    this._relaxArea(i0 - 2, j0 - 2, i1 + 2, j1 + 2, 2);
    this._markDirty(i0 - 3, j0 - 3, i1 + 3, j1 + 3);
  }

  stampRut(wx, wz, weight = 1.0) {
    const [gx, gz] = this.worldToGrid(wx, wz);
    const i = Math.round(gx);
    const j = Math.round(gz);
    if (i < 2 || i >= this.res - 2 || j < 2 || j >= this.res - 2) return;
    const k = this.idx(i, j);
    const mat = this.materials[k];
    if (mat === MAT.COMPACTED) return; // Packed roads resist ruts!
    const sink = (mat === MAT.MUD ? 0.022 : mat === MAT.SAND ? 0.012 : 0.005) * weight;
    if (this.rutWear[k] < 0.95) {
      this.rutWear[k] = Math.min(1, this.rutWear[k] + 0.14 * weight);
      if (mat === MAT.GRASS && this.rutWear[k] > 0.45) this.materials[k] = MAT.DIRT;
      this.heights[k] = Math.max(this.baseRock[k], this.heights[k] - sink);
      this._markDirty(i - 1, j - 1, i + 1, j + 1);
    }
  }

  _relaxArea(i0, j0, i1, j1, iterations = 1) {
    const minI = Math.max(2, i0);
    const maxI = Math.min(this.res - 3, i1);
    const minJ = Math.max(2, j0);
    const maxJ = Math.min(this.res - 3, j1);
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    for (let it = 0; it < iterations; it++) {
      for (let j = minJ; j <= maxJ; j++) {
        for (let i = minI; i <= maxI; i++) {
          const k = this.idx(i, j);
          const mat = this.materials[k];
          if (mat === MAT.ROCK) continue;
          const maxSlope = (MAT_INFO[mat]?.repose || 0.52) * this.cell;
          const h = this.heights[k];
          for (const [di, dj] of dirs) {
            const nk = this.idx(i + di, j + dj);
            const diff = h - this.heights[nk];
            if (diff > maxSlope) {
              const transfer = (diff - maxSlope) * 0.22;
              this.heights[k] -= transfer;
              this.heights[nk] += transfer;
              if (transfer > 0.04 && this.materials[nk] === MAT.GRASS) {
                this.materials[nk] = mat === MAT.GRASS ? MAT.DIRT : mat;
              }
            }
          }
        }
      }
    }
  }

  _buildWater() {
    // Procedural stylized flowing ripple + foam texture for river water
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3c9ee8';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle flowing current bands
    for (let i = 0; i < 28; i++) {
      const x = hash2(i, 1.3) * 256;
      const y = hash2(i, 4.7) * 256;
      const w = 8 + hash2(i, 7.1) * 18;
      const h = 36 + hash2(i, 9.2) * 58;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(205, 240, 255, 0.34)' : 'rgba(95, 190, 248, 0.32)';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();
      if (y + h > 256) {
        ctx.beginPath();
        ctx.roundRect(x, y - 256, w, h, 8);
        ctx.fill();
      }
    }
    // Crisp white ripple streaks
    ctx.strokeStyle = 'rgba(240, 251, 255, 0.55)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 22; i++) {
      const x = hash2(i, 12.1) * 256;
      const y = hash2(i, 18.4) * 256;
      const len = 18 + hash2(i, 22.7) * 28;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 4, y + len * 0.5, x - 2, y + len);
      ctx.stroke();
    }

    const waterTex = new THREE.CanvasTexture(c);
    waterTex.wrapS = THREE.RepeatWrapping;
    waterTex.wrapT = THREE.RepeatWrapping;
    waterTex.repeat.set(16, 16);
    this.waterTex = waterTex;

    const waterGeo = new THREE.PlaneGeometry(this.size, this.size, 64, 64);
    waterGeo.rotateX(-Math.PI / 2);

    // Paint shoreline foam tint onto water vertices close to riverbank heights
    const pos = waterGeo.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i);
      const wz = pos.getZ(i);
      const gh = this.getHeight(wx, wz);
      const bankProximity = Math.max(0, 1 - Math.abs(gh - WATER_LEVEL) / 0.85);
      const foam = bankProximity * bankProximity;
      cols[i * 3] = 0.78 + foam * 0.22;
      cols[i * 3 + 1] = 0.90 + foam * 0.10;
      cols[i * 3 + 2] = 0.98 + foam * 0.02;
    }
    waterGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));

    const waterMat = new THREE.MeshToonMaterial({
      color: 0xffffff,
      map: waterTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
    });
    this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this.waterMesh.position.y = WATER_LEVEL;
    this.waterMesh.receiveShadow = true;
    this.scene.add(this.waterMesh);
  }

  _buildSwamp() {
    // Murky perched bog water inside SE Mire Swamp basin
    const sc = document.createElement('canvas');
    sc.width = 128;
    sc.height = 128;
    const sctx = sc.getContext('2d');
    sctx.fillStyle = '#3b5c43';
    sctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 40; i++) {
      const x = hash2(i, 3.3) * 128;
      const y = hash2(i, 8.8) * 128;
      const r = 4 + hash2(i, 12.2) * 11;
      sctx.fillStyle = i % 2 === 0 ? 'rgba(92, 134, 72, 0.35)' : 'rgba(34, 52, 38, 0.35)';
      sctx.beginPath();
      sctx.arc(x, y, r, 0, Math.PI * 2);
      sctx.fill();
    }
    const swampTex = new THREE.CanvasTexture(sc);
    swampTex.wrapS = THREE.RepeatWrapping;
    swampTex.wrapT = THREE.RepeatWrapping;
    swampTex.repeat.set(3, 3);
    this.swampWaterTex = swampTex;

    const swampGeo = new THREE.CircleGeometry(LANDMARKS.swampBasin.radius + 1.8, 32);
    swampGeo.rotateX(-Math.PI / 2);
    const swampMat = new THREE.MeshToonMaterial({
      color: 0x6c9c72,
      map: swampTex,
      transparent: true,
      opacity: 0.9,
    });
    this.swampWaterMesh = new THREE.Mesh(swampGeo, swampMat);
    this.swampWaterMesh.position.set(
      LANDMARKS.swampBasin.x,
      this.swampWaterLevel,
      LANDMARKS.swampBasin.z
    );
    this.scene.add(this.swampWaterMesh);

    // Gleaming Sunken Azurite & Gold Deposit on the swamp floor (exposed once drained!)
    this.swampDepositGroup = new THREE.Group();
    const sx = LANDMARKS.swampBasin.x;
    const sz = LANDMARKS.swampBasin.z;
    const floorY = this.getHeight(sx, sz);
    this.swampDepositGroup.position.set(sx, floorY, sz);

    const azuMat = new THREE.MeshToonMaterial({ color: 0x2563eb, emissive: 0x102a72 });
    const goldMat = new THREE.MeshToonMaterial({ color: 0xfacc15, emissive: 0x6b4700 });
    const spireGeo = new THREE.OctahedronGeometry(0.95, 0);
    const nuggetGeo = new THREE.DodecahedronGeometry(0.55, 0);

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const rad = 1.5 + (i % 3) * 2.1;
      const isGold = i % 3 === 0;
      const m = new THREE.Mesh(isGold ? nuggetGeo : spireGeo, isGold ? goldMat : azuMat);
      m.position.set(Math.cos(ang) * rad, isGold ? 0.35 : 0.72, Math.sin(ang) * rad);
      m.scale.set(
        0.8 + (i % 3) * 0.25,
        isGold ? 0.75 : 1.35 + (i % 2) * 0.45,
        0.8 + (i % 2) * 0.25
      );
      m.rotation.set(0.15 * (i % 3), ang, 0.1 * (i % 2));
      m.castShadow = true;
      addInkOutline(m, { edgeThreshold: 22 });
      this.swampDepositGroup.add(m);
    }

    const gleamRingGeo = new THREE.RingGeometry(4.2, 5.1, 28);
    gleamRingGeo.rotateX(-Math.PI / 2);
    this.swampGleamRing = new THREE.Mesh(
      gleamRingGeo,
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    this.swampGleamRing.position.y = 0.22;
    this.swampGleamRing.visible = false;
    this.swampDepositGroup.add(this.swampGleamRing);

    this.scene.add(this.swampDepositGroup);
  }

  _exposeSwampDeposit() {
    const cx = LANDMARKS.swampBasin.x;
    const cz = LANDMARKS.swampBasin.z;
    const [cgx, cgz] = this.worldToGrid(cx, cz);
    const rCells = Math.ceil(9.5 / this.cell);
    const i0 = Math.max(2, Math.floor(cgx) - rCells);
    const i1 = Math.min(this.res - 3, Math.ceil(cgx) + rCells);
    const j0 = Math.max(2, Math.floor(cgz) - rCells);
    const j1 = Math.min(this.res - 3, Math.ceil(cgz) + rCells);

    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const [vx, vz] = this.gridToWorld(i, j);
        const dist = Math.hypot(vx - cx, vz - cz);
        if (dist < 8.5) {
          this.materials[this.idx(i, j)] = MAT.AZURITE;
        }
      }
    }
    this._markDirty(i0 - 1, j0 - 1, i1 + 1, j1 + 1);
    if (this.swampGleamRing) this.swampGleamRing.visible = true;
  }

  setSwampState(level, drained) {
    this.swampWaterLevel = level;
    this.swampDrained = Boolean(drained);
    if (this.swampWaterMesh) {
      this.swampWaterMesh.position.y = this.swampWaterLevel;
      this.swampWaterMesh.visible = this.swampWaterLevel > -0.32;
      const frac = Math.max(0.25, Math.min(1, (this.swampWaterLevel + 0.35) / (SWAMP_INITIAL_WATER + 0.35)));
      this.swampWaterMesh.scale.set(frac, 1, frac);
    }
    if (this.swampGleamRing) {
      this.swampGleamRing.visible = this.swampDrained;
    }
  }

  getSwampDrainPct() {
    const span = SWAMP_INITIAL_WATER - 0.08;
    const drained = Math.max(0, SWAMP_INITIAL_WATER - this.swampWaterLevel);
    return Math.min(100, (drained / span) * 100);
  }

  checkSwampDrainage(dt, particles) {
    if (this.swampDrained && this.swampWaterLevel <= -0.35) {
      return { justDrained: false, draining: false };
    }

    this.swampCheckTimer += dt;
    if (this.swampCheckTimer >= 0.25) {
      this.swampCheckTimer = 0;
      this.swampDrainBreach = this._findSwampDrainPath();
    }

    let justDrained = false;
    const draining = Boolean(this.swampDrainBreach);

    if (draining && this.swampWaterLevel > -0.36) {
      this.swampWaterLevel = Math.max(-0.36, this.swampWaterLevel - dt * 0.45);
      if (this.swampWaterMesh) {
        this.swampWaterMesh.position.y = this.swampWaterLevel;
        const frac = Math.max(0.2, Math.min(1, (this.swampWaterLevel + 0.36) / (SWAMP_INITIAL_WATER + 0.36)));
        this.swampWaterMesh.scale.set(frac, 1, frac);
        if (this.swampWaterLevel <= -0.33) this.swampWaterMesh.visible = false;
      }

      // Emit rushing water splashes along the breach channel
      if (particles && Math.random() < 0.7) {
        const bx = this.swampDrainBreach.x + (Math.random() - 0.5) * 2.5;
        const bz = this.swampDrainBreach.z + (Math.random() - 0.5) * 2.5;
        particles.spawnSplash(bx, this.getHeight(bx, bz) + 0.25, bz, [0.48, 0.72, 0.62]);
      }

      if (!this.swampDrained && this.swampWaterLevel <= 0.08) {
        this.swampDrained = true;
        this._exposeSwampDeposit();
        justDrained = true;
      }
    }

    return { justDrained, draining };
  }

  _findSwampDrainPath() {
    // Fast bounded BFS from swamp center to check if player dug a channel below swampWaterLevel to the river!
    const cx = LANDMARKS.swampBasin.x;
    const cz = LANDMARKS.swampBasin.z;
    const [si, sj] = this.worldToGrid(cx, cz);
    const startI = Math.round(si);
    const startJ = Math.round(sj);

    const [minGi, minGj] = this.worldToGrid(16, 58);
    const [maxGi, maxGj] = this.worldToGrid(84, 106);
    const i0 = Math.max(2, Math.floor(minGi));
    const i1 = Math.min(this.res - 3, Math.ceil(maxGi));
    const j0 = Math.max(2, Math.floor(minGj));
    const j1 = Math.min(this.res - 3, Math.ceil(maxGj));

    const w = i1 - i0 + 1;
    const h = j1 - j0 + 1;
    const visited = new Uint8Array(w * h);
    const queue = [];

    const pushCell = (ci, cj) => {
      const lx = ci - i0;
      const ly = cj - j0;
      if (lx < 0 || lx >= w || ly < 0 || ly >= h) return;
      const idx = ly * w + lx;
      if (visited[idx]) return;
      visited[idx] = 1;
      queue.push(ci, cj);
    };

    pushCell(startI, startJ);
    // Allow water to flow across channels cut below current water level (with generous 0.16m spillover)
    const threshold = Math.max(0.25, this.swampWaterLevel + 0.14);
    let head = 0;

    while (head < queue.length) {
      const ci = queue[head++];
      const cj = queue[head++];
      const [wx, wz] = this.gridToWorld(ci, cj);
      const dSwamp = Math.hypot(wx - cx, wz - cz);

      // Reached river bank or low drainage outlet outside swamp rim!
      const rx = riverCenterX(wz);
      const rw = riverHalfWidth(wz);
      if (dSwamp > LANDMARKS.swampBasin.radius + 3.5) {
        if (Math.abs(wx - rx) < rw + 4.5 || this.heights[this.idx(ci, cj)] < 0.45) {
          return { x: (wx + cx) * 0.5, z: (wz + cz) * 0.5 };
        }
      }

      const neighbors = [[ci - 1, cj], [ci + 1, cj], [ci, cj - 1], [ci, cj + 1]];
      for (const [ni, nj] of neighbors) {
        if (ni < i0 || ni > i1 || nj < j0 || nj > j1) continue;
        const nIdx = (nj - j0) * w + (ni - i0);
        if (visited[nIdx]) continue;
        const nh = this.heights[this.idx(ni, nj)];
        if (nh <= threshold) {
          visited[nIdx] = 1;
          queue.push(ni, nj);
        }
      }
    }
    return null;
  }

  _buildConveyor() {
    // Comic-outlined industrial Auto Sand Conveyor at West edge of Sand Pit!
    const g = new THREE.Group();
    const cx = LANDMARKS.sandConveyor.x;
    const cz = LANDMARKS.sandConveyor.z;
    const cy = this.getHeight(cx, cz);
    g.position.set(cx, cy, cz);
    this.conveyorChutePos.set(cx, cy, cz);

    // Ground parking pad with hazard yellow markings under the chute
    const pad = createOutlinedBox(6.8, 0.2, 6.2, 0x3b4048);
    pad.position.set(0, 0.06, 0);
    g.add(pad);
    for (const s of [-2.4, 0, 2.4]) {
      const stripe = createOutlinedBox(0.7, 0.24, 5.4, 0xf4be16);
      stripe.position.set(s, 0.08, 0);
      g.add(stripe);
    }

    // Steel gantry legs straddling the Hauler parking lane
    for (const sz of [-3.1, 3.1]) {
      const post = createOutlinedBox(0.45, 5.6, 0.45, 0x2f343a);
      post.position.set(0, 2.8, sz);
      g.add(post);
    }
    const crossBeam = createOutlinedBox(0.7, 0.5, 6.8, 0xf4be16);
    crossBeam.position.set(0, 5.5, 0);
    g.add(crossBeam);

    // Overhead Sand Chute Funnel
    const chute = createOutlinedBox(1.8, 1.3, 1.8, 0xf4be16);
    chute.position.set(0.3, 4.7, 0);
    g.add(chute);
    const spout = createOutlinedCyl(0.7, 0.45, 0.9, 8, 0x2f343a);
    spout.position.set(0.3, 3.7, 0);
    g.add(spout);

    // Inclined Conveyor Truss extending east into Sand Pit (+X)
    const beltGroup = new THREE.Group();
    beltGroup.position.set(4.5, 3.0, 0);
    beltGroup.rotation.z = -0.34; // rises toward -X (chute)

    const truss = createOutlinedBox(9.2, 0.55, 1.5, 0x4b535d);
    beltGroup.add(truss);

    // Animated scrolling sand belt CanvasTexture
    const bc = document.createElement('canvas');
    bc.width = 64;
    bc.height = 64;
    const bctx = bc.getContext('2d');
    bctx.fillStyle = '#25282c';
    bctx.fillRect(0, 0, 64, 64);
    bctx.fillStyle = '#e8c468';
    for (let y = 0; y < 64; y += 16) {
      bctx.fillRect(8, y + 3, 48, 8);
    }
    const beltTex = new THREE.CanvasTexture(bc);
    beltTex.wrapS = THREE.RepeatWrapping;
    beltTex.wrapT = THREE.RepeatWrapping;
    beltTex.repeat.set(6, 1);
    this.conveyorBeltTex = beltTex;

    const beltMesh = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 0.14, 1.15),
      new THREE.MeshLambertMaterial({ map: beltTex })
    );
    beltMesh.position.y = 0.32;
    beltGroup.add(beltMesh);
    g.add(beltGroup);

    // Feed Hopper at eastern sand intake (+X = +8.5)
    const hopper = createOutlinedBox(2.6, 1.8, 2.4, 0xf4be16);
    hopper.position.set(8.6, 1.1, 0);
    g.add(hopper);
    const sandHeap = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), toonMat(0xe6c275));
    sandHeap.scale.set(1.1, 0.55, 1.0);
    sandHeap.position.set(8.6, 2.0, 0);
    g.add(sandHeap);

    // Support tower at midpoint
    const midLeg = createOutlinedBox(0.42, 3.1, 1.4, 0x2f343a);
    midLeg.position.set(4.8, 1.5, 0);
    g.add(midLeg);

    g.add(this._makeSignpost(-3.4, 0, -3.4, 'AUTO CONVEYOR', '#4ADE80'));
    g.visible = false;
    this.conveyorGroup = g;
    this.scene.add(g);
  }

  setConveyorBuilt(built) {
    this.conveyorBuilt = Boolean(built);
    if (this.conveyorGroup) {
      this.conveyorGroup.visible = this.conveyorBuilt;
    }
  }

  _buildLandmarks() {
    // 1. SAND BAY DROP-OFF BUNKER
    const bay = new THREE.Group();
    const bx = LANDMARKS.sandBay.x;
    const bz = LANDMARKS.sandBay.z;
    const by = this.getHeight(bx, bz);
    bay.position.set(bx, by, bz);

    const slab = createOutlinedBox(16, 0.36, 16, 0xb8bec2);
    slab.position.y = 0.08;
    bay.add(slab);

    const wallBack = createOutlinedBox(0.8, 2.4, 16, 0x8e959b);
    wallBack.position.set(-7.6, 1.2, 0);
    bay.add(wallBack);

    const wallN = createOutlinedBox(15.5, 2.1, 0.8, 0x8e959b);
    wallN.position.set(0, 1.05, -7.6);
    bay.add(wallN);

    const wallS = createOutlinedBox(15.5, 2.1, 0.8, 0x8e959b);
    wallS.position.set(0, 1.05, 7.6);
    bay.add(wallS);

    for (let s = -5.5; s <= 5.5; s += 2.2) {
      const stripe = createOutlinedBox(0.9, 0.14, 1.1, 0xf4bd18);
      stripe.position.set(7.5, 0.25, s);
      bay.add(stripe);
    }

    const ringGeo = new THREE.RingGeometry(5.2, 6.0, 32);
    ringGeo.rotateX(-Math.PI / 2);
    this.bayRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xffd230, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    this.bayRing.position.set(0.3, 0.34, 0);
    bay.add(this.bayRing);
    bay.add(this._makeSignpost(-7.6, 2.4, -6.4, 'SAND BAY', '#F5C018'));
    this.scene.add(bay);

    // 2. Cute Comic-Outlined Yard Workshop Shack
    const shed = new THREE.Group();
    const sx = LANDMARKS.yard.x - 15;
    const sz = LANDMARKS.yard.z + 12;
    shed.position.set(sx, this.getHeight(sx, sz), sz);
    const sWall = createOutlinedBox(7.2, 3.6, 5.4, 0xc74336);
    sWall.position.y = 1.8;
    shed.add(sWall);
    const sRoof = createOutlinedBox(8.0, 0.55, 6.2, 0x2f343a);
    sRoof.position.y = 3.85;
    shed.add(sRoof);
    const sDoor = createOutlinedBox(2.4, 2.6, 0.16, 0xf4be16);
    sDoor.position.set(0, 1.3, 2.72);
    shed.add(sDoor);
    this.scene.add(shed);

    // 3. Radio Beacon Tower on Hidden Pickup Hilltop
    const tx = LANDMARKS.hiddenTruck.x + 5.5;
    const tz = LANDMARKS.hiddenTruck.z - 4.5;
    const tower = new THREE.Group();
    tower.position.set(tx, this.getHeight(tx, tz), tz);
    const mast = createOutlinedCyl(0.14, 0.36, 13.5, 6, 0xdfe4ea);
    mast.position.y = 6.75;
    tower.add(mast);
    this.towerLight = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff3b30 })
    );
    this.towerLight.position.y = 13.7;
    tower.add(this.towerLight);
    this.scene.add(tower);

    // 4. Landmark Signposts
    this._placeWorldSign(LANDMARKS.sandPit.x - 16, LANDMARKS.sandPit.z - 8, 'SAND PIT', '#E6C275');
    this._placeWorldSign(LANDMARKS.gravelQuarry.x + 12, LANDMARKS.gravelQuarry.z - 8, 'GRAVEL', '#AEB4B8');
    this._placeWorldSign(LANDMARKS.azuriteVein.x + 12, LANDMARKS.azuriteVein.z + 8, 'AZURITE', '#3B82F6');
    this._placeWorldSign(LANDMARKS.boulderHillTop.x, LANDMARKS.boulderHillTop.z, 'BOULDER GOAL', '#4ADE80');
    this._placeWorldSign(LANDMARKS.ford.x - 11, LANDMARKS.ford.z - 6, 'RIVER FORD', '#60A5FA');
    this._placeWorldSign(LANDMARKS.jumpZone.x + 16, LANDMARKS.jumpZone.z - 6, 'RIVER JUMP', '#FB923C');
    this._placeWorldSign(LANDMARKS.swampChannel.x + 2, LANDMARKS.swampChannel.z - 8, 'DRAIN SWAMP', '#34D399');

    // Boulder Goal Summit Ring
    const bTopY = this.getHeight(LANDMARKS.boulderHillTop.x, LANDMARKS.boulderHillTop.z);
    const goalRingGeo = new THREE.RingGeometry(5.6, 6.4, 32);
    goalRingGeo.rotateX(-Math.PI / 2);
    this.boulderGoalRing = new THREE.Mesh(
      goalRingGeo,
      new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    this.boulderGoalRing.position.set(LANDMARKS.boulderHillTop.x, bTopY + 0.16, LANDMARKS.boulderHillTop.z);
    this.scene.add(this.boulderGoalRing);

    // Azurite Quarry Rocks
    const rockGeo = new THREE.DodecahedronGeometry(1.9, 0);
    const rockMat = toonMat(0x9aa0a4);
    for (let r = 0; r < 20; r++) {
      const ang = (r / 20) * Math.PI * 2;
      const dist = 8 + hash2(r, 9.1) * 9;
      const rx = LANDMARKS.azuriteVein.x + Math.cos(ang) * dist;
      const rz = LANDMARKS.azuriteVein.z + Math.sin(ang) * dist;
      const rock = new THREE.Mesh(rockGeo, rockMat);
      rock.scale.set(0.8 + hash2(r, 1) * 1.6, 0.5 + hash2(r, 2) * 1.1, 0.8 + hash2(r, 3) * 1.4);
      rock.position.set(rx, this.getHeight(rx, rz) + 0.4, rz);
      rock.rotation.set(hash2(r, 4) * 2, hash2(r, 5) * 6, hash2(r, 6));
      rock.castShadow = true;
      rock.receiveShadow = true;
      addInkOutline(rock, { edgeThreshold: 22 });
      this.scene.add(rock);
    }
  }

  _buildStuntRings() {
    const torusGeo = new THREE.TorusGeometry(3.8, 0.34, 10, 24);
    for (const def of STUNT_RINGS) {
      const y = Math.max(WATER_LEVEL, this.getHeight(def.x, def.z)) + def.yOffset;
      const mat = new THREE.MeshToonMaterial({ color: 0xffc81a, emissive: 0x5c3c00 });
      const mesh = new THREE.Mesh(torusGeo, mat);
      mesh.position.set(def.x, y, def.z);
      mesh.rotation.y = def.rotY;
      addInkOutline(mesh, { edgeThreshold: 30 });
      this.scene.add(mesh);
      this.stuntRingMeshes.push({
        ...def,
        y,
        mesh,
        collected: false,
      });
    }
  }

  setStuntRingCollected(id, collected) {
    const r = this.stuntRingMeshes.find((m) => m.id === id);
    if (!r) return;
    r.collected = collected;
    r.mesh.material.color.setHex(collected ? 0x22c55e : 0xffc81a);
    r.mesh.material.emissive.setHex(collected ? 0x0b4a22 : 0x5c3c00);
    r.mesh.material.transparent = collected;
    r.mesh.material.opacity = collected ? 0.38 : 1.0;
  }

  _buildWaypointBeacon() {
    const g = new THREE.Group();
    const beamGeo = new THREE.CylinderGeometry(0.45, 1.6, 36, 12, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffd230,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 18;
    g.add(beam);

    const ringGeo = new THREE.RingGeometry(2.6, 3.3, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xffd230, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    ring.position.y = 0.35;
    g.add(ring);

    const diamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.1, 0),
      new THREE.MeshBasicMaterial({ color: 0xffd230 })
    );
    diamond.position.y = 7.5;
    addInkOutline(diamond, { edgeThreshold: 20 });
    g.add(diamond);

    this.waypointBeacon = g;
    this.waypointDiamond = diamond;
    this.scene.add(g);
  }

  setWaypoint(wx, wz, visible = true) {
    if (!this.waypointBeacon) return;
    this.waypointBeacon.visible = visible;
    if (visible) {
      const y = Math.max(WATER_LEVEL, this.getHeight(wx, wz));
      this.waypointBeacon.position.set(wx, y, wz);
    }
  }

  _makeSignpost(x, y, z, text, bgColor) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const post = createOutlinedBox(0.28, 2.45, 0.28, 0x6b4423);
    post.position.y = 1.22;
    g.add(post);

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#15171A';
    ctx.fillRect(0, 0, 256, 96);
    ctx.fillStyle = bgColor;
    ctx.fillRect(8, 8, 240, 80);
    ctx.fillStyle = '#15171A';
    ctx.font = '900 28px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 50);

    const tex = new THREE.CanvasTexture(canvas);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 1.25, 0.18),
      [
        toonMat(0x15171a),
        toonMat(0x15171a),
        toonMat(0x15171a),
        toonMat(0x15171a),
        new THREE.MeshBasicMaterial({ map: tex }),
        new THREE.MeshBasicMaterial({ map: tex }),
      ]
    );
    board.position.y = 3.0;
    board.castShadow = true;
    addInkOutline(board, { edgeThreshold: 25 });
    g.add(board);
    return g;
  }

  _placeWorldSign(wx, wz, text, bgColor) {
    const wy = this.getHeight(wx, wz);
    this.scene.add(this._makeSignpost(wx, wy, wz, text, bgColor));
  }

  _buildTrees() {
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.36, 2.4, 7);
    const trunkMat = toonMat(0x6b3e1e);
    const cone1Geo = new THREE.ConeGeometry(2.15, 4.1, 7);
    const cone2Geo = new THREE.ConeGeometry(1.65, 3.6, 7);
    const cone3Geo = new THREE.ConeGeometry(1.15, 2.9, 7);
    const foliageMat1 = toonMat(0x14592f);
    const foliageMat2 = toonMat(0x1a6f3a);
    const stumpGeo = new THREE.CylinderGeometry(0.32, 0.42, 0.65, 7);

    const addTreeAt = (wx, wz, scale) => {
      const wy = this.getHeight(wx, wz);
      const root = new THREE.Group();
      root.position.set(wx, wy, wz);

      const stump = new THREE.Mesh(stumpGeo, trunkMat);
      stump.position.y = 0.3;
      stump.castShadow = true;
      addInkOutline(stump, { edgeThreshold: 28 });
      root.add(stump);

      const upper = new THREE.Group();
      upper.position.y = 0.55;
      upper.scale.setScalar(scale);

      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 1.2;
      trunk.castShadow = true;
      addInkOutline(trunk, { edgeThreshold: 30 });
      upper.add(trunk);

      const c1 = new THREE.Mesh(cone1Geo, foliageMat1);
      c1.position.y = 3.5;
      c1.castShadow = true;
      addInkOutline(c1, { edgeThreshold: 26 });
      upper.add(c1);

      const c2 = new THREE.Mesh(cone2Geo, foliageMat2);
      c2.position.y = 5.6;
      c2.castShadow = true;
      addInkOutline(c2, { edgeThreshold: 26 });
      upper.add(c2);

      const c3 = new THREE.Mesh(cone3Geo, foliageMat1);
      c3.position.y = 7.4;
      c3.castShadow = true;
      addInkOutline(c3, { edgeThreshold: 26 });
      upper.add(c3);

      root.add(upper);
      this.scene.add(root);

      this.trees.push({
        id: this.trees.length,
        x: wx,
        z: wz,
        root,
        upper,
        radius: 0.8 * scale,
        felled: false,
        fallAngle: 0,
        fallVel: 0,
        fallDirX: 1,
        fallDirZ: 0,
        settled: false,
      });
    };

    // Place 6 intentional starter pines right along the Yard -> River Ford logging road for Stage 1!
    const roadTrees = [
      [-32, 19, 1.0],
      [-26, 22, 1.15],
      [-20, 17, 0.95],
      [-14, 21, 1.1],
      [-23, 14, 1.05],
      [-10, 15, 0.95],
    ];
    for (const [tx, tz, sc] of roadTrees) {
      addTreeAt(tx, tz, sc);
    }

    // Scatter 145 more Nordic spruce trees across the 280m wilderness
    let seed = 1;
    while (this.trees.length < 152 && seed < 1800) {
      seed++;
      const wx = (hash2(seed, 11.3) - 0.5) * (this.size - 26);
      const wz = (hash2(seed, 29.7) - 0.5) * (this.size - 26);

      const rx = riverCenterX(wz);
      const rw = riverHalfWidth(wz);
      if (Math.abs(wx - rx) < rw + 4.5) continue;
      if (Math.hypot(wx - LANDMARKS.yard.x, wz - LANDMARKS.yard.z) < 20) continue;
      if (Math.hypot(wx - LANDMARKS.sandBay.x, wz - LANDMARKS.sandBay.z) < 16) continue;
      if (Math.hypot(wx - LANDMARKS.sandPit.x, wz - LANDMARKS.sandPit.z) < 18) continue;
      if (Math.hypot(wx - LANDMARKS.sandConveyor.x, wz - LANDMARKS.sandConveyor.z) < 10) continue;
      if (Math.hypot(wx - LANDMARKS.gravelQuarry.x, wz - LANDMARKS.gravelQuarry.z) < 14) continue;
      if (Math.hypot(wx - LANDMARKS.azuriteVein.x, wz - LANDMARKS.azuriteVein.z) < 16) continue;
      if (Math.hypot(wx - LANDMARKS.boulderHillTop.x, wz - LANDMARKS.boulderHillTop.z) < 13) continue;
      if (Math.hypot(wx - LANDMARKS.boulderStart.x, wz - LANDMARKS.boulderStart.z) < 8) continue;
      if (Math.hypot(wx - LANDMARKS.hiddenTruck.x, wz - LANDMARKS.hiddenTruck.z) < 5.5) continue;
      if (Math.hypot(wx - LANDMARKS.swampBasin.x, wz - LANDMARKS.swampBasin.z) < 18) continue;
      if (Math.hypot(wx - LANDMARKS.swampChannel.x, wz - LANDMARKS.swampChannel.z) < 10) continue;

      let tooClose = false;
      for (const t of this.trees) {
        if (Math.hypot(t.x - wx, t.z - wz) < 6.4) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;
      addTreeAt(wx, wz, 0.85 + hash2(seed, 53.1) * 0.6);
    }
  }

  _buildGrassTufts() {
    // Stylized low-poly 3-blade crossed grass tuft cluster (1,600+ instances across grassy meadows!)
    const positions = [];
    const normals = [];
    const blades = [
      { ang: 0, tilt: 0.14, h: 0.62, w: 0.16, ox: 0.0, oz: 0.0 },
      { ang: 2.1, tilt: 0.22, h: 0.52, w: 0.14, ox: 0.09, oz: -0.05 },
      { ang: 4.2, tilt: 0.19, h: 0.56, w: 0.15, ox: -0.08, oz: 0.07 },
    ];
    for (const b of blades) {
      const ca = Math.cos(b.ang);
      const sa = Math.sin(b.ang);
      const x0 = b.ox - ca * b.w;
      const z0 = b.oz - sa * b.w;
      const x1 = b.ox + ca * b.w;
      const z1 = b.oz + sa * b.w;
      const tx = b.ox - sa * b.tilt;
      const tz = b.oz + ca * b.tilt;
      positions.push(x0, 0, z0, x1, 0, z1, tx, b.h, tz);
      normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    }

    const tuftGeo = new THREE.BufferGeometry();
    tuftGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    tuftGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));

    const grassMat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      emissive: 0x244612,
      side: THREE.DoubleSide,
    });
    grassMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.grassUniforms.uTime;
      shader.vertexShader =
        'uniform float uTime;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float sway = sin(uTime * 2.1 + instanceMatrix[3][0] * 0.22 + instanceMatrix[3][2] * 0.19) * 0.14;
          transformed.x += sway * max(0.0, position.y);`
        );
    };

    const TARGET_COUNT = 1650;
    const inst = new THREE.InstancedMesh(tuftGeo, grassMat, TARGET_COUNT);
    inst.castShadow = false;
    inst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const tmpCol = new THREE.Color();
    const normalVec = new THREE.Vector3();
    let placed = 0;

    for (let s = 1; s < 9500 && placed < TARGET_COUNT; s++) {
      const wx = (hash2(s, 37.3) - 0.5) * (this.size - 22);
      const wz = (hash2(s, 61.9) - 0.5) * (this.size - 22);
      if (this.getMaterialAt(wx, wz) !== MAT.GRASS) continue;
      const wy = this.getHeight(wx, wz);
      if (wy < 1.15) continue;
      this.getNormal(wx, wz, normalVec);
      if (normalVec.y < 0.82) continue;

      dummy.position.set(wx, wy - 0.03, wz);
      dummy.rotation.set(0, hash2(s, 14.5) * Math.PI * 2, 0);
      const sc = 0.8 + hash2(s, 83.2) * 0.85;
      dummy.scale.set(sc, sc * (0.85 + hash2(s, 41.7) * 0.4), sc);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);

      const shade = 0.9 + hash2(s, 19.6) * 0.22;
      tmpCol.setRGB(0.42 * shade, 0.76 * shade, 0.22 * shade);
      inst.setColorAt(placed, tmpCol);
      placed++;
    }

    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    this.grassTuftMesh = inst;
    this.scene.add(inst);
  }

  _buildWildflowers() {
    const count = 420;
    const geo = new THREE.DodecahedronGeometry(0.15, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xfffdf2 });
    const inst = new THREE.InstancedMesh(geo, mat, count);
    const dummy = new THREE.Object3D();
    let placed = 0;
    for (let s = 1; s < 2000 && placed < count; s++) {
      const wx = (hash2(s, 71.1) - 0.5) * (this.size - 24);
      const wz = (hash2(s, 93.4) - 0.5) * (this.size - 24);
      if (this.getMaterialAt(wx, wz) !== MAT.GRASS) continue;
      const wy = this.getHeight(wx, wz);
      if (wy < 1.2) continue;
      dummy.position.set(wx, wy + 0.16, wz);
      dummy.scale.setScalar(0.75 + hash2(s, 17.2) * 0.75);
      dummy.updateMatrix();
      inst.setMatrixAt(placed, dummy.matrix);
      placed++;
    }
    inst.count = placed;
    inst.instanceMatrix.needsUpdate = true;
    this.scene.add(inst);
  }

  _buildBoulder() {
    const geo = new THREE.IcosahedronGeometry(1.9, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const n = 0.86 + hash2(Math.round(vx * 10), Math.round(vz * 10 + vy * 7)) * 0.28;
      pos.setXYZ(i, vx * n, vy * n * 0.88, vz * n);
    }
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, toonMat(0x9ca2a8));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addInkOutline(mesh, { edgeThreshold: 18, hull: 0.03 });
    this.scene.add(mesh);

    const bx = LANDMARKS.boulderStart.x;
    const bz = LANDMARKS.boulderStart.z;
    const by = this.getHeight(bx, bz) + 1.55;
    mesh.position.set(bx, by, bz);

    this.boulder = {
      mesh,
      pos: new THREE.Vector3(bx, by, bz),
      vel: new THREE.Vector3(),
      radius: 1.8,
      onSummit: false,
    };
  }

  fellTree(tree, pushX, pushZ, instant = false) {
    if (tree.felled && !instant) return false;
    tree.felled = true;
    const len = Math.hypot(pushX, pushZ) || 1;
    tree.fallDirX = pushX / len;
    tree.fallDirZ = pushZ / len;
    if (instant) {
      tree.fallAngle = Math.PI * 0.48;
      tree.settled = true;
      const axis = new THREE.Vector3(tree.fallDirZ, 0, -tree.fallDirX).normalize();
      tree.upper.setRotationFromAxisAngle(axis, tree.fallAngle);
    } else {
      tree.fallVel = 0.85;
    }
    return true;
  }

  update(dt, time) {
    this.grassUniforms.uTime.value = time;

    if (this.waterMesh) {
      this.waterMesh.position.y = WATER_LEVEL + Math.sin(time * 1.8) * 0.04;
    }
    if (this.waterTex) {
      this.waterTex.offset.y -= dt * 0.16;
      this.waterTex.offset.x = Math.sin(time * 0.45) * 0.05;
    }
    if (this.swampWaterTex && this.swampWaterMesh?.visible) {
      this.swampWaterTex.offset.x += dt * 0.025;
      this.swampWaterTex.offset.y += dt * 0.018;
    }
    if (this.swampGleamRing?.visible) {
      const s = 1 + Math.sin(time * 3.2) * 0.07;
      this.swampGleamRing.scale.set(s, s, 1);
    }
    if (this.conveyorBuilt && this.conveyorBeltTex) {
      this.conveyorBeltTex.offset.x += dt * 1.6;
    }
    if (this.bayRing) {
      const s = 1 + Math.sin(time * 3.0) * 0.04;
      this.bayRing.scale.set(s, s, 1);
    }
    if (this.boulderGoalRing) {
      const s = 1 + Math.sin(time * 2.5) * 0.04;
      this.boulderGoalRing.scale.set(s, s, 1);
    }
    if (this.towerLight) {
      this.towerLight.visible = Math.sin(time * 4.5) > -0.2;
    }
    if (this.waypointDiamond) {
      this.waypointDiamond.rotation.y = time * 2.4;
      this.waypointDiamond.position.y = 7.5 + Math.sin(time * 3.5) * 1.1;
    }
    for (const r of this.stuntRingMeshes) {
      if (!r.collected) {
        r.mesh.position.y = r.y + Math.sin(time * 2.2 + r.id) * 0.35;
      }
    }

    for (const t of this.trees) {
      if (!t.felled || t.settled) continue;
      t.fallVel += 4.2 * dt;
      t.fallAngle += t.fallVel * dt;
      if (t.fallAngle >= Math.PI * 0.48) {
        t.fallAngle = Math.PI * 0.48;
        t.settled = true;
      }
      const axis = new THREE.Vector3(t.fallDirZ, 0, -t.fallDirX).normalize();
      t.upper.setRotationFromAxisAngle(axis, t.fallAngle);
    }

    if (this.boulder) {
      const b = this.boulder;
      const n = this.getNormal(b.pos.x, b.pos.z);
      b.vel.x += n.x * 6.8 * dt;
      b.vel.z += n.z * 6.8 * dt;

      const damping = Math.exp(-3.5 * dt);
      b.vel.x *= damping;
      b.vel.z *= damping;

      if (Math.hypot(b.vel.x, b.vel.z) < 0.08) {
        b.vel.x = 0;
        b.vel.z = 0;
      }

      b.pos.x = Math.max(-this.half + 8, Math.min(this.half - 8, b.pos.x + b.vel.x * dt));
      b.pos.z = Math.max(-this.half + 8, Math.min(this.half - 8, b.pos.z + b.vel.z * dt));

      const targetY = this.getHeight(b.pos.x, b.pos.z) + b.radius * 0.85;
      b.pos.y += (targetY - b.pos.y) * Math.min(1, dt * 14);
      b.mesh.position.copy(b.pos);

      const speed = Math.hypot(b.vel.x, b.vel.z);
      if (speed > 0.05) {
        const rollAxis = new THREE.Vector3(b.vel.z, 0, -b.vel.x).normalize();
        b.mesh.rotateOnWorldAxis(rollAxis, (speed * dt) / b.radius);
      }

      const dSummit = Math.hypot(
        b.pos.x - LANDMARKS.boulderHillTop.x,
        b.pos.z - LANDMARKS.boulderHillTop.z
      );
      b.onSummit = dSummit < LANDMARKS.boulderHillTop.radius && b.pos.y > 9.8;
    }

    this.flushUpdates();
  }

  resetTerrain() {
    this._initTerrainData();
    this._syncAllVertices();
    this.setSwampState(SWAMP_INITIAL_WATER, false);
    this.swampDrainBreach = null;
    this.setConveyorBuilt(false);

    for (const t of this.trees) {
      t.felled = false;
      t.settled = false;
      t.fallAngle = 0;
      t.fallVel = 0;
      t.upper.rotation.set(0, 0, 0);
      t.root.position.y = this.getHeight(t.x, t.z);
    }

    for (const r of this.stuntRingMeshes) {
      this.setStuntRingCollected(r.id, false);
    }

    if (this.boulder) {
      const bx = LANDMARKS.boulderStart.x;
      const bz = LANDMARKS.boulderStart.z;
      this.boulder.pos.set(bx, this.getHeight(bx, bz) + 1.55, bz);
      this.boulder.vel.set(0, 0, 0);
      this.boulder.onSummit = false;
      this.boulder.mesh.position.copy(this.boulder.pos);
    }
  }
}
