import * as THREE from 'three';
import { MAT, MAT_INFO } from './constants.js';

const MAX_PARTICLES = 240;

export class DirtParticleSystem {
  constructor(scene) {
    this.scene = scene;
    const geo = new THREE.DodecahedronGeometry(0.24, 0);
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = true;

    this.particles = [];
    const dummy = new THREE.Object3D();
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    const white = new THREE.Color(0xffffff);

    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        alive: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        rotVel: new THREE.Vector3(),
        scale: 1,
        life: 0,
        maxLife: 1,
        gravity: 14,
      });
      this.mesh.setMatrixAt(i, dummy.matrix);
      this.mesh.setColorAt(i, white);
    }
    this.cursor = 0;
    this.dummy = new THREE.Object3D();
    this.tmpColor = new THREE.Color();
    this.scene.add(this.mesh);
  }

  spawnClod(x, y, z, vx, vy, vz, matId = MAT.DIRT, scale = 1.0, life = 0.9) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;

    p.alive = true;
    p.pos.set(x, y, z);
    p.vel.set(vx, vy, vz);
    p.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    p.rotVel.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    p.scale = scale * (0.75 + Math.random() * 0.55);
    p.life = life;
    p.maxLife = life;
    p.gravity = 15;

    const info = MAT_INFO[matId] || MAT_INFO[MAT.DIRT];
    const jitter = (Math.random() - 0.5) * 0.1;
    this.tmpColor.setRGB(
      Math.max(0, Math.min(1, info.color[0] + jitter)),
      Math.max(0, Math.min(1, info.color[1] + jitter)),
      Math.max(0, Math.min(1, info.color[2] + jitter))
    );
    this.mesh.setColorAt(this.cursor === 0 ? MAX_PARTICLES - 1 : this.cursor - 1, this.tmpColor);
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  spawnExhaust(x, y, z, heavy = false) {
    const idx = this.cursor;
    const p = this.particles[idx];
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;

    p.alive = true;
    p.pos.set(x, y, z);
    p.vel.set(
      (Math.random() - 0.5) * (heavy ? 0.95 : 0.6),
      (heavy ? 2.4 : 1.8) + Math.random() * 0.9,
      (Math.random() - 0.5) * (heavy ? 0.95 : 0.6)
    );
    p.rot.set(0, 0, 0);
    p.rotVel.set(1.4, 1.4, 1.4);
    p.scale = (heavy ? 0.95 : 0.55) + Math.random() * (heavy ? 0.55 : 0.4);
    p.life = heavy ? 0.9 : 0.65;
    p.maxLife = p.life;
    p.gravity = heavy ? -1.5 : -1.2; // rises

    if (heavy) {
      this.tmpColor.setRGB(0.11, 0.12, 0.14);
    } else {
      this.tmpColor.setRGB(0.28, 0.29, 0.31);
    }
    this.mesh.setColorAt(idx, this.tmpColor);
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  spawnSplash(x, y, z, colorRgb = null) {
    const idx = this.cursor;
    const p = this.particles[idx];
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;

    p.alive = true;
    p.pos.set(x, y, z);
    p.vel.set((Math.random() - 0.5) * 3.5, 2.2 + Math.random() * 2.2, (Math.random() - 0.5) * 3.5);
    p.rot.set(0, 0, 0);
    p.rotVel.set(4, 4, 4);
    p.scale = 0.65;
    p.life = 0.55;
    p.maxLife = 0.55;
    p.gravity = 12;

    if (colorRgb) {
      this.tmpColor.setRGB(colorRgb[0], colorRgb[1], colorRgb[2]);
    } else {
      this.tmpColor.setRGB(0.75, 0.91, 1.0);
    }
    this.mesh.setColorAt(idx, this.tmpColor);
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  spawnSpark(x, y, z, colorHex = 0xffb703, speed = 5.0) {
    const idx = this.cursor;
    const p = this.particles[idx];
    this.cursor = (this.cursor + 1) % MAX_PARTICLES;

    p.alive = true;
    p.pos.set(x, y, z);
    p.vel.set(
      (Math.random() - 0.5) * speed,
      1.8 + Math.random() * speed * 0.7,
      (Math.random() - 0.5) * speed
    );
    p.rot.set(0, 0, 0);
    p.rotVel.set(8, 8, 8);
    p.scale = 0.72;
    p.life = 0.65;
    p.maxLife = 0.65;
    p.gravity = 9.5;

    this.tmpColor.setHex(colorHex);
    this.mesh.setColorAt(idx, this.tmpColor);
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  spawnCelebrationBurst(x, y, z) {
    const colors = [0xffd230, 0x4ade80, 0x38bdf8, 0xf97316, 0xf43f5e];
    for (let i = 0; i < 24; i++) {
      this.spawnSpark(x, y + 1.4, z, colors[i % colors.length], 10.5);
    }
  }

  update(dt, terrain) {
    let anyChanged = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.alive) continue;
      anyChanged = true;
      p.life -= dt;
      if (p.life <= 0) {
        p.alive = false;
        this.dummy.scale.setScalar(0);
        this.dummy.updateMatrix();
        this.mesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }

      p.vel.y -= p.gravity * dt;
      p.pos.addScaledVector(p.vel, dt);
      p.rot.x += p.rotVel.x * dt;
      p.rot.y += p.rotVel.y * dt;
      p.rot.z += p.rotVel.z * dt;

      if (p.gravity > 0 && terrain) {
        const gh = terrain.getHeight(p.pos.x, p.pos.z);
        if (p.pos.y < gh + 0.12) {
          p.pos.y = gh + 0.12;
          p.vel.y *= -0.25;
          p.vel.x *= 0.65;
          p.vel.z *= 0.65;
        }
      }

      const lifeT = Math.min(1, p.life / (p.maxLife * 0.35));
      this.dummy.position.copy(p.pos);
      this.dummy.rotation.copy(p.rot);
      this.dummy.scale.setScalar(p.scale * lifeT);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    if (anyChanged) {
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
