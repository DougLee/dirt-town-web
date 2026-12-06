import * as THREE from 'three';

// Shared 3-band toon gradient map for crisp Dirt Town cel-shading
let _toonGradient = null;
export function getToonGradient() {
  if (_toonGradient) return _toonGradient;
  const data = new Uint8Array([
    115, 115, 115, 255,
    200, 200, 200, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  _toonGradient = tex;
  return _toonGradient;
}

export const INK_MAT = new THREE.MeshBasicMaterial({
  color: 0x15171a,
  side: THREE.BackSide,
});

export const EDGE_MAT = new THREE.LineBasicMaterial({
  color: 0x15171a,
  transparent: true,
  opacity: 0.78,
});

export function toonMat(color, opts = {}) {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGradient(),
    ...opts,
  });
}

/**
 * Adds Dirt Town's signature comic-book dark ink edges to a mesh.
 * Uses crisp crease EdgesGeometry for clean flat-shaded industrial silhouettes,
 * plus optional inverted-hull outline for rounded/organic shapes.
 */
export function addInkOutline(mesh, { hull = 0, edgeThreshold = 26 } = {}) {
  if (edgeThreshold > 0) {
    const edges = new THREE.EdgesGeometry(mesh.geometry, edgeThreshold);
    const lines = new THREE.LineSegments(edges, EDGE_MAT);
    lines.renderOrder = 1;
    mesh.add(lines);
  }
  if (hull > 0) {
    const outline = new THREE.Mesh(mesh.geometry, INK_MAT);
    outline.scale.setScalar(1 + hull);
    outline.castShadow = false;
    outline.receiveShadow = false;
    mesh.add(outline);
  }
  return mesh;
}

export function createOutlinedBox(w, h, d, color, opts = {}) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, toonMat(color, opts));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  addInkOutline(mesh, { edgeThreshold: 22 });
  return mesh;
}

export function createOutlinedCyl(rt, rb, h, segs, color, opts = {}) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, segs);
  const mesh = new THREE.Mesh(geo, toonMat(color, opts));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  addInkOutline(mesh, { edgeThreshold: 28 });
  return mesh;
}
