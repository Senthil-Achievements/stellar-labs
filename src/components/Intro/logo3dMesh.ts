import type { Logo3DData } from "./logo3dData";

export const REF_HALF_DEPTH = 4.5;
export const Z_RIM = 0.46;
export const Z_RIDGE_SPAN = 0.54;

export type CapFacet2D = {
  part: number;
  isDiamond: boolean;
  x0: number;
  y0: number;
  z0: number;
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  y2: number;
  z2: number;
  nx: number;
  ny: number;
  nz: number;
  ridge: number;
};

export type WallQuad2D = {
  part: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  nx: number;
  ny: number;
};

export type Logo3DPart = {
  cx: number;
  cy: number;
  offX: number;
  offY: number;
  offZ: number;
  ax: number;
  ay: number;
  az: number;
  spinAngle: number;
  delay: number;
  span: number;
  /** Byte offset into the Uint16 index buffer. */
  indexByteOffset: number;
  indexCount: number;
  wireStart: number;
  wireCount: number;
};

export type Logo3DMesh = {
  vertData: Float32Array;
  indexData: Uint16Array;
  indexCount: number;
  wireData: Float32Array;
  wireCount: number;
  capFacets2D: CapFacet2D[];
  wallQuads: WallQuad2D[];
  parts: Logo3DPart[];
};

/**
 * Builds the chiseled diamond-bevel mesh: crease-split front/back cap facets,
 * extruded rim walls around every contour loop, and per-part assembly data.
 */
export function buildLogo3DMesh(data: Logo3DData): Logo3DMesh {
  const scale = data.scale || 0.01;
  const shapes = data.shapes;
  const cosWallCrease = Math.cos((32.0 * Math.PI) / 180.0);
  const cosCapCrease = Math.cos((20.0 * Math.PI) / 180.0);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let totalCapTris = 0;
  let totalWallSegs = 0;

  for (let s = 0; s < shapes.length; s++) {
    const sh = shapes[s];
    const vRaw = sh.v;
    totalCapTris += (sh.f.length / 3) | 0;
    for (let lp = 0; lp < sh.l.length; lp++) {
      totalWallSegs += sh.l[lp];
    }
    for (let k = 0; k < vRaw.length; k += 2) {
      const x = vRaw[k] * scale;
      const y = vRaw[k + 1] * scale;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }

  const centerX = 0.5 * (minX + maxX);
  const centerY = 0.5 * (minY + maxY);

  const vertCount = totalCapTris * 6 + totalWallSegs * 4;
  const triIndexCount = totalCapTris * 6 + totalWallSegs * 6;

  // Interleaved attributes: pos(3), norm(3), part(1: -1=wall, 0..1=chisel ridge height)
  const vertData = new Float32Array(vertCount * 7);
  const indexData = new Uint16Array(triIndexCount);
  const wireVerts: number[] = [];

  const capFacets2D: CapFacet2D[] = [];
  const wallQuads: WallQuad2D[] = [];
  const parts: Logo3DPart[] = [];

  let vCursor = 0;
  let iCursor = 0;

  function writeVert(
    idx: number,
    x: number,
    y: number,
    z: number,
    nx: number,
    ny: number,
    nz: number,
    part: number,
  ) {
    const o = idx * 7;
    vertData[o] = x;
    vertData[o + 1] = y;
    vertData[o + 2] = z;
    vertData[o + 3] = nx;
    vertData[o + 4] = ny;
    vertData[o + 5] = nz;
    vertData[o + 6] = part;
  }

  for (let s = 0; s < shapes.length; s++) {
    const sh = shapes[s];
    const isDiamond = sh.d === 1;
    const vRaw = sh.v;
    const hRaw = sh.h;
    const loops = sh.l;
    const faces = sh.f;
    const nv = vRaw.length >>> 1;
    const nTris = (faces.length / 3) | 0;

    const startIdx = iCursor;
    const startWireVert = (wireVerts.length / 3) | 0;

    const vx = new Float32Array(nv);
    const vy = new Float32Array(nv);
    const vh = new Float32Array(nv);
    const vzNorm = new Float32Array(nv);

    for (let k = 0; k < nv; k++) {
      vx[k] = vRaw[k * 2] * scale - centerX;
      vy[k] = vRaw[k * 2 + 1] * scale - centerY;
      const hk = hRaw ? hRaw[k] * 0.01 : 0.0;
      vh[k] = hk;
      vzNorm[k] = Z_RIM + Z_RIDGE_SPAN * hk;
    }

    // Part local centroid from the outer contour loop
    const outerLen = loops[0] || nv;
    let cxPart = 0.0;
    let cyPart = 0.0;
    for (let k = 0; k < outerLen; k++) {
      cxPart += vx[k];
      cyPart += vy[k];
    }
    cxPart /= Math.max(1, outerLen);
    cyPart /= Math.max(1, outerLen);

    const dist = Math.hypot(cxPart, cyPart);
    const dirX = dist > 1.5 ? cxPart / dist : 0.0;
    const dirY = dist > 1.5 ? cyPart / dist : 1.0;
    const radialPush = 40.0 + dist * 0.92;
    const depthWave = Math.sin(cyPart * 0.085 + Math.abs(cxPart) * 0.065);
    const offZ = depthWave * 54.0 + ((s % 3) - 1) * 24.0;

    let ax = -dirY;
    let ay = dirX;
    let az = 0.42 * (cxPart >= 0.0 ? 1.0 : -1.0);
    const aLen = Math.hypot(ax, ay, az) || 1.0;
    ax /= aLen;
    ay /= aLen;
    az /= aLen;

    const normDist = Math.min(1.0, dist / 72.0);
    const delay = normDist * 0.34;
    const spinSign = s % 2 === 0 ? 1.0 : -1.0;

    // Face normals at reference depth + vertex-to-triangle adjacency
    const fnx = new Float32Array(nTris);
    const fny = new Float32Array(nTris);
    const fnz = new Float32Array(nTris);
    const vertTris: number[][] = Array.from({ length: nv }, () => []);

    for (let t = 0; t < nTris; t++) {
      const a = faces[t * 3];
      const b = faces[t * 3 + 1];
      const c = faces[t * 3 + 2];
      const abx = vx[b] - vx[a];
      const aby = vy[b] - vy[a];
      const abz = (vzNorm[b] - vzNorm[a]) * REF_HALF_DEPTH;

      const acx = vx[c] - vx[a];
      const acy = vy[c] - vy[a];
      const acz = (vzNorm[c] - vzNorm[a]) * REF_HALF_DEPTH;

      let nx = aby * acz - abz * acy;
      let ny = abz * acx - abx * acz;
      let nz = abx * acy - aby * acx;
      const len = Math.hypot(nx, ny, nz) || 1.0;
      nx /= len;
      ny /= len;
      nz /= len;
      if (nz < 0) {
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }

      fnx[t] = nx;
      fny[t] = ny;
      fnz[t] = nz;

      vertTris[a].push(t);
      vertTris[b].push(t);
      vertTris[c].push(t);

      capFacets2D.push({
        part: s,
        isDiamond,
        x0: vx[a],
        y0: vy[a],
        z0: vzNorm[a],
        x1: vx[b],
        y1: vy[b],
        z1: vzNorm[b],
        x2: vx[c],
        y2: vy[c],
        z2: vzNorm[c],
        nx,
        ny,
        nz,
        ridge: (vh[a] + vh[b] + vh[c]) * 0.3333,
      });
    }

    // Front chiseled cap
    for (let t = 0; t < nTris; t++) {
      const triIdx = [faces[t * 3], faces[t * 3 + 1], faces[t * 3 + 2]];
      const tnx = fnx[t];
      const tny = fny[t];
      const tnz = fnz[t];
      const baseV = vCursor;

      for (let cIdx = 0; cIdx < 3; cIdx++) {
        const vi = triIdx[cIdx];
        let sx = tnx;
        let sy = tny;
        let sz = tnz;
        if (!isDiamond) {
          sx = 0.0;
          sy = 0.0;
          sz = 0.0;
          const adj = vertTris[vi];
          for (let j = 0; j < adj.length; j++) {
            const ot = adj[j];
            if (tnx * fnx[ot] + tny * fny[ot] + tnz * fnz[ot] >= cosCapCrease) {
              sx += fnx[ot];
              sy += fny[ot];
              sz += fnz[ot];
            }
          }
        }
        const sl = Math.hypot(sx, sy, sz) || 1.0;
        const partVal = isDiamond ? 2.0 + vh[vi] : vh[vi];
        writeVert(vCursor++, vx[vi], vy[vi], vzNorm[vi], sx / sl, sy / sl, sz / sl, partVal);
      }

      indexData[iCursor++] = baseV;
      indexData[iCursor++] = baseV + 1;
      indexData[iCursor++] = baseV + 2;

      const ia = triIdx[0];
      const ib = triIdx[1];
      const ic = triIdx[2];
      wireVerts.push(
        vx[ia],
        vy[ia],
        vzNorm[ia],
        vx[ib],
        vy[ib],
        vzNorm[ib],
        vx[ib],
        vy[ib],
        vzNorm[ib],
        vx[ic],
        vy[ic],
        vzNorm[ic],
        vx[ic],
        vy[ic],
        vzNorm[ic],
        vx[ia],
        vy[ia],
        vzNorm[ia],
      );
    }

    // Back chiseled cap (mirrored Z, reversed winding)
    for (let t = 0; t < nTris; t++) {
      const triIdx = [faces[t * 3], faces[t * 3 + 2], faces[t * 3 + 1]];
      const tnx = fnx[t];
      const tny = fny[t];
      const tnz = fnz[t];
      const baseV = vCursor;

      for (let cIdx = 0; cIdx < 3; cIdx++) {
        const vi = triIdx[cIdx];
        let sx = tnx;
        let sy = tny;
        let sz = tnz;
        if (!isDiamond) {
          sx = 0.0;
          sy = 0.0;
          sz = 0.0;
          const adj = vertTris[vi];
          for (let j = 0; j < adj.length; j++) {
            const ot = adj[j];
            if (tnx * fnx[ot] + tny * fny[ot] + tnz * fnz[ot] >= cosCapCrease) {
              sx += fnx[ot];
              sy += fny[ot];
              sz += fnz[ot];
            }
          }
        }
        const sl = Math.hypot(sx, sy, sz) || 1.0;
        const partVal = isDiamond ? 2.0 + vh[vi] : vh[vi];
        writeVert(vCursor++, vx[vi], vy[vi], -vzNorm[vi], sx / sl, sy / sl, -sz / sl, partVal);
      }

      indexData[iCursor++] = baseV;
      indexData[iCursor++] = baseV + 1;
      indexData[iCursor++] = baseV + 2;
    }

    // Extruded vertical rim walls along outer & hole loops
    let loopStart = 0;
    for (let lp = 0; lp < loops.length; lp++) {
      const L = loops[lp];
      const snx = new Float32Array(L);
      const sny = new Float32Array(L);

      for (let k = 0; k < L; k++) {
        const u = loopStart + k;
        const v = loopStart + ((k + 1) % L);
        const dx = vx[v] - vx[u];
        const dy = vy[v] - vy[u];
        const len = Math.hypot(dx, dy);
        if (len > 1e-9) {
          snx[k] = dy / len;
          sny[k] = -dx / len;
        } else {
          snx[k] = 1.0;
          sny[k] = 0.0;
        }
      }

      for (let k = 0; k < L; k++) {
        const u = loopStart + k;
        const v = loopStart + ((k + 1) % L);
        const prevK = (k - 1 + L) % L;
        const nextK = (k + 1) % L;

        const cx = snx[k];
        const cy = sny[k];
        let nux = cx;
        let nuy = cy;
        let nvx = cx;
        let nvy = cy;

        if (snx[prevK] * cx + sny[prevK] * cy >= cosWallCrease) {
          const sx = snx[prevK] + cx;
          const sy = sny[prevK] + cy;
          const sl = Math.hypot(sx, sy) || 1.0;
          nux = sx / sl;
          nuy = sy / sl;
        } else {
          wireVerts.push(vx[u], vy[u], Z_RIM, vx[u], vy[u], -Z_RIM);
        }

        if (cx * snx[nextK] + cy * sny[nextK] >= cosWallCrease) {
          const sx = cx + snx[nextK];
          const sy = cy + sny[nextK];
          const sl = Math.hypot(sx, sy) || 1.0;
          nvx = sx / sl;
          nvy = sy / sl;
        }

        wireVerts.push(vx[u], vy[u], -Z_RIM, vx[v], vy[v], -Z_RIM);

        wallQuads.push({
          part: s,
          x0: vx[u],
          y0: vy[u],
          x1: vx[v],
          y1: vy[v],
          nx: cx,
          ny: cy,
        });

        const qBase = vCursor;
        writeVert(vCursor++, vx[u], vy[u], Z_RIM, nux, nuy, 0.0, -1.0);
        writeVert(vCursor++, vx[u], vy[u], -Z_RIM, nux, nuy, 0.0, -1.0);
        writeVert(vCursor++, vx[v], vy[v], -Z_RIM, nvx, nvy, 0.0, -1.0);
        writeVert(vCursor++, vx[v], vy[v], Z_RIM, nvx, nvy, 0.0, -1.0);

        indexData[iCursor++] = qBase;
        indexData[iCursor++] = qBase + 1;
        indexData[iCursor++] = qBase + 2;
        indexData[iCursor++] = qBase;
        indexData[iCursor++] = qBase + 2;
        indexData[iCursor++] = qBase + 3;
      }

      loopStart += L;
    }

    parts.push({
      cx: cxPart,
      cy: cyPart,
      offX: dirX * radialPush,
      offY: dirY * radialPush,
      offZ,
      ax,
      ay,
      az,
      spinAngle: (0.85 + 0.55 * normDist) * spinSign,
      delay,
      span: 1.0 - delay,
      indexByteOffset: startIdx * 2,
      indexCount: iCursor - startIdx,
      wireStart: startWireVert,
      wireCount: ((wireVerts.length / 3) | 0) - startWireVert,
    });
  }

  return {
    vertData,
    indexData,
    indexCount: iCursor,
    wireData: new Float32Array(wireVerts),
    wireCount: wireVerts.length / 3,
    capFacets2D,
    wallQuads,
    parts,
  };
}
