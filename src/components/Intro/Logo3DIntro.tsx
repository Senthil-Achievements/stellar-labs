import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { LOGO3D_DATA } from "./logo3dData";
import { REF_HALF_DEPTH, Z_RIM, buildLogo3DMesh, type Logo3DMesh } from "./logo3dMesh";

export type Logo3DHandle = {
  /** 0 = fully exploded, 1 = fully assembled emblem. */
  setProgress: (progress: number) => void;
  /** Restart the assembly from the beginning (used by intro replay). */
  reset: () => void;
  /**
   * Start the render loop. It is intentionally not started at mount: the
   * full-screen WebGL scene would otherwise draw every frame while the page
   * is still hydrating, slowing the first paint and the intro's own start.
   */
  start: () => void;
  /** Stop the settle turntable so a snapshot stays frame-identical. */
  freezeCamera: () => void;
  /**
   * Draw the current progress synchronously. The drawing buffer is not
   * preserved, so callers must copy the canvas in the same task.
   */
  renderOnce: () => void;
  /** Freeze the render loop once the logo has been cut away. */
  stop: () => void;
};

type Logo3DIntroProps = {
  className?: string;
};

type CameraState = {
  yaw: number;
  pitch: number;
  targetYaw: number;
  targetPitch: number;
  zoom: number;
  targetZoom: number;
  panX: number;
  panY: number;
  targetPanX: number;
  targetPanY: number;
  depthMm: number;
};

type LoopApi = {
  reset: () => void;
  start: () => void;
  freezeCamera: () => void;
  renderOnce: () => void;
  stop: () => void;
};

const INITIAL_YAW = -0.36;
const INITIAL_PITCH = 0.2;
const INITIAL_ZOOM = 1;

function mat4Perspective(
  out: Float32Array,
  fovRad: number,
  aspect: number,
  near: number,
  far: number,
) {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1.0 / (near - far);
  out.fill(0);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1.0;
  out[14] = 2.0 * far * near * nf;
}

function mat4Mul(out: Float32Array, a: Float32Array, b: Float32Array) {
  for (let c = 0; c < 4; c++) {
    const b0 = b[c * 4];
    const b1 = b[c * 4 + 1];
    const b2 = b[c * 4 + 2];
    const b3 = b[c * 4 + 3];
    out[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
  }
}

function createCamera(): CameraState {
  return {
    yaw: INITIAL_YAW,
    pitch: INITIAL_PITCH,
    targetYaw: INITIAL_YAW,
    targetPitch: INITIAL_PITCH,
    zoom: INITIAL_ZOOM,
    targetZoom: INITIAL_ZOOM,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    depthMm: 9.0,
  };
}

const BACKGROUND_VERTEX = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const BACKGROUND_FRAGMENT = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  varying vec2 v_uv;
  void main() {
    float d = length(vec2(v_uv.x * 0.92, v_uv.y - 0.04));
    vec3 cCenter = vec3(0.068, 0.080, 0.105);
    vec3 cMid    = vec3(0.031, 0.036, 0.046);
    vec3 cEdge   = vec3(0.018, 0.021, 0.026);
    vec3 col = mix(cCenter, cMid, smoothstep(0.0, 0.68, d));
    col = mix(col, cEdge, smoothstep(0.62, 1.35, d));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const SOLID_VERTEX = `
  precision highp float;
  attribute vec3 a_pos;
  attribute vec3 a_norm;
  attribute float a_part;

  uniform mat4 u_mvp;
  uniform mat4 u_mv;
  uniform float u_halfDepth;

  varying vec3 v_objPos;
  varying vec3 v_objNorm;
  varying vec3 v_viewPos;
  varying float v_part;

  void main() {
    vec3 p = vec3(a_pos.xy, a_pos.z * u_halfDepth);
    vec4 vp = u_mv * vec4(p, 1.0);
    float zScale = u_halfDepth / 4.5;
    v_objPos = a_pos;
    v_objNorm = a_part < -0.5 ? a_norm : normalize(vec3(a_norm.xy * zScale, a_norm.z));
    v_viewPos = vp.xyz;
    v_part = a_part;
    gl_Position = u_mvp * vec4(p, 1.0);
  }
`;

const SOLID_FRAGMENT = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  varying vec3 v_objPos;
  varying vec3 v_objNorm;
  varying vec3 v_viewPos;
  varying float v_part;

  uniform mat3 u_normMat;
  uniform int u_finish;
  uniform float u_time;

  vec3 samplePrismaticChromeEnv(vec3 R, vec2 objXY, float sweep, bool enableBluePrism) {
    float sky = smoothstep(-0.60, 0.75, R.y);
    vec3 env = mix(vec3(0.015, 0.024, 0.045), vec3(0.09, 0.14, 0.23), sky);

    float horizon = exp(-pow((R.y - 0.02) * 6.5, 2.0));
    env += vec3(0.20, 0.30, 0.46) * horizon;

    float sbX = smoothstep(-0.82, -0.56, R.x) * (1.0 - smoothstep(-0.08, 0.16, R.x));
    float sbY = smoothstep(0.24, 0.42, R.y) * (1.0 - smoothstep(0.84, 0.96, R.y));
    env += vec3(0.78, 0.84, 0.94) * (sbX * sbY * smoothstep(-0.25, 0.30, R.z));

    float bluePanel1 = exp(-pow(((-R.x * 0.72 + R.y * 0.69) - 0.08 + sweep * 0.55) * 5.4, 2.0)) * smoothstep(-0.35, 0.65, R.z);
    float bluePanel2 = smoothstep(0.10, 0.55, R.x) * smoothstep(-0.68, -0.05, R.y) * (1.0 - smoothstep(0.35, 0.72, R.y));
    float blueArc    = exp(-pow(((R.x * 0.52 + R.y * 0.85) + 0.22 - sweep * 0.4) * 6.8, 2.0)) * smoothstep(-0.3, 0.6, R.z);

    float keyStrip = exp(-pow(((R.x * 0.76 + R.y * 0.65) - 0.22 - sweep) * 8.5, 2.0)) * smoothstep(-0.2, 0.6, R.z);

    if (enableBluePrism) {
      vec3 deepSapphire = vec3(0.10, 0.34, 0.78);
      vec3 electricIce  = vec3(0.28, 0.72, 1.12);
      vec3 warmAccent   = vec3(0.68, 0.50, 0.36);

      float wingSpread = clamp(abs(objXY.x) / 68.0, 0.0, 1.0);
      env += electricIce  * bluePanel1 * 0.82;
      env += deepSapphire * bluePanel2 * 0.78;
      env += mix(deepSapphire, electricIce, 0.55) * blueArc * 0.62;
      env += mix(vec3(0.65, 0.72, 0.82), warmAccent, 0.45 * wingSpread) * keyStrip * 0.72;
    } else {
      env += vec3(0.55, 0.62, 0.72) * (bluePanel1 * 0.75 + keyStrip * 0.85);
    }

    return env;
  }

  float ggxSpec(vec3 N, vec3 V, vec3 L, float rough) {
    float ndl = max(dot(N, L), 0.0);
    if (ndl <= 0.0) return 0.0;
    vec3 H = normalize(V + L);
    float ndh = max(dot(N, H), 0.0);
    float a = rough * rough;
    float a2 = a * a;
    float denom = ndh * ndh * (a2 - 1.0) + 1.0;
    return (a2 / max(3.14159265 * denom * denom, 1e-5)) * ndl * 0.25;
  }

  vec3 acesToneMap(vec3 x) {
    vec3 a = x * (2.51 * x + 0.03);
    vec3 b = x * (2.43 * x + 0.59) + 0.14;
    return clamp(a / b, 0.0, 1.0);
  }

  void main() {
    bool isWall = (v_part < -0.5);
    bool isDiamond = (v_part > 1.5);
    float ridge = isDiamond ? clamp(v_part - 2.0, 0.0, 1.3) : clamp(v_part, 0.0, 1.0);

    vec3 objN = v_objNorm;
    if (isWall) {
      float zAbs = abs(v_objPos.z) / 0.46;
      float zSign = v_objPos.z >= 0.0 ? 1.0 : -1.0;
      float rimChamfer = smoothstep(0.72, 1.0, zAbs);
      objN = normalize(mix(v_objNorm, vec3(0.0, 0.0, zSign), rimChamfer * 0.50));
    } else if (!isDiamond) {
      vec2 dome = v_objPos.xy * 0.00095;
      objN = normalize(vec3(objN.x + dome.x * objN.z, objN.y + dome.y * objN.z, objN.z));
    }

    vec3 N = normalize(u_normMat * objN);
    vec3 V = normalize(-v_viewPos);
    vec3 R = reflect(-V, N);

    float sweep = 0.20 * sin(u_time * 1.0);

    vec3 L_key  = normalize(vec3(-0.56, 0.58, 0.59));
    vec3 L_blue = normalize(vec3( 0.62, 0.26, 0.74));
    vec3 L_ice  = normalize(vec3( 0.36,-0.58, 0.73));
    vec3 L_rim  = normalize(vec3(-0.18, 0.84,-0.51));

    float ndl_key  = max(dot(N, L_key),  0.0);
    float ndl_blue = max(dot(N, L_blue), 0.0);
    float ndl_ice  = max(dot(N, L_ice),  0.0);
    float ndl_rim  = max(dot(N, L_rim),  0.0);
    float fresnel  = pow(1.0 - max(dot(N, V), 0.0), 3.2);

    float spineCrest = isWall ? 0.0 : smoothstep(0.82, 1.18, ridge);
    float outerRim   = isWall ? 0.40 : (1.0 - smoothstep(0.0, 0.12, ridge));

    vec3 hdr = vec3(0.0);

    if (u_finish == 0 || u_finish == 3) {
      if (isDiamond) {
        vec3 R_int = refract(-V, N, 0.414);
        vec3 envExt = samplePrismaticChromeEnv(R, v_objPos.xy, sweep, true);
        vec3 envInt = samplePrismaticChromeEnv(vec3(R_int.xy * 1.35, -R_int.z), v_objPos.xy, -sweep, true);

        float disp = dot(N.xy, vec2(2.6, -1.9)) + sweep * 1.8;
        vec3 fire = vec3(
          0.55 + 0.45 * cos(disp),
          0.68 + 0.32 * cos(disp + 1.85),
          0.85 + 0.25 * cos(disp + 3.70)
        );

        float sKey  = ggxSpec(N, V, L_key,  0.065) * 1.85;
        float sBlue = ggxSpec(N, V, L_blue, 0.095) * 1.55;
        float sIce  = ggxSpec(N, V, L_ice,  0.110) * 1.25;
        float sRim  = ggxSpec(N, V, L_rim,  0.090) * 1.35;

        vec3 crystalCore = vec3(0.025, 0.075, 0.165) * (0.35 + 1.15 * ndl_blue + 0.85 * ndl_key);
        vec3 F = vec3(0.58, 0.72, 0.90) + vec3(0.42, 0.28, 0.10) * fresnel;

        hdr = crystalCore
            + (envExt * 0.72 + envInt * fire * 0.58) * F
            + vec3(0.96, 0.99, 1.00) * sKey
            + vec3(0.32, 0.78, 1.18) * sBlue
            + vec3(0.24, 0.62, 1.05) * sIce
            + fire * sRim * 0.95;

        hdr += vec3(0.78, 0.92, 1.08) * spineCrest * 0.42;
        hdr += vec3(0.38, 0.72, 1.05) * outerRim * (0.14 + 0.45 * fresnel);
      } else {
        vec3 envCol = samplePrismaticChromeEnv(R, v_objPos.xy, sweep, true);

        vec3 metalBase = vec3(0.026, 0.035, 0.052) * (0.30 + 0.95 * ndl_key)
                       + vec3(0.018, 0.058, 0.135) * (ndl_blue * 0.95 + ndl_ice * 0.75);

        vec3 F0 = vec3(0.56, 0.62, 0.72);
        vec3 F = F0 + (vec3(0.75, 0.88, 1.0) - F0) * fresnel;

        float sKey  = ggxSpec(N, V, L_key,  0.095) * 1.35;
        float sBlue = ggxSpec(N, V, L_blue, 0.145) * 1.25;
        float sIce  = ggxSpec(N, V, L_ice,  0.165) * 0.95;
        float sRim  = ggxSpec(N, V, L_rim,  0.130) * 1.10;

        vec3 specLight = vec3(0.92, 0.96, 1.00) * sKey
                       + vec3(0.24, 0.66, 1.08) * sBlue
                       + vec3(0.18, 0.52, 0.96) * sIce
                       + vec3(0.42, 0.74, 1.05) * sRim;

        hdr = metalBase + envCol * F * 0.82 + specLight;

        hdr += vec3(0.52, 0.74, 0.96) * spineCrest * (0.06 + 0.28 * ndl_key + 0.26 * ndl_blue);
        hdr += vec3(0.25, 0.56, 0.92) * outerRim * (0.08 + 0.38 * fresnel + 0.24 * ndl_rim);
      }
    } else if (u_finish == 1) {
      vec3 envCol = samplePrismaticChromeEnv(R, v_objPos.xy, sweep, false);
      float grain = 0.94 + 0.06 * sin(v_objPos.x * 5.0 + v_objPos.y * 1.2);
      vec3 F0 = vec3(0.62, 0.66, 0.72) * grain;
      vec3 F = F0 + (1.0 - F0) * fresnel;

      float spec = ggxSpec(N, V, L_key, 0.11) * 1.45
                 + ggxSpec(N, V, L_blue, 0.16) * 0.85
                 + ggxSpec(N, V, L_rim, 0.14) * 0.95;

      vec3 base = vec3(0.055, 0.062, 0.075) * (0.30 + 0.85 * ndl_key + 0.40 * ndl_blue);
      hdr = base + envCol * F * 0.85 + F * spec + vec3(0.35, 0.40, 0.46) * spineCrest * ndl_key;
    } else {
      vec3 base = isWall ? vec3(0.24, 0.27, 0.32) : mix(vec3(0.34, 0.38, 0.44), vec3(0.48, 0.52, 0.58), spineCrest);
      float diff = 0.24 + 0.68 * ndl_key + 0.32 * ndl_blue + 0.18 * ndl_ice + 0.20 * ndl_rim;
      float spec = ggxSpec(N, V, L_key, 0.20) * 0.55;
      hdr = base * diff + vec3(0.75, 0.85, 0.95) * spec;
    }

    vec3 col = pow(acesToneMap(hdr), vec3(1.0 / 2.2));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const WIRE_VERTEX = `
  precision highp float;
  attribute vec3 a_pos;
  uniform mat4 u_mvp;
  uniform float u_halfDepth;
  void main() {
    vec3 p = vec3(a_pos.xy, a_pos.z * u_halfDepth);
    gl_Position = u_mvp * vec4(p, 1.0);
  }
`;

const WIRE_FRAGMENT = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  void main() {
    gl_FragColor = vec4(0.72, 0.93, 1.0, 0.78);
  }
`;

type SolidLocations = {
  norm: number;
  part: number;
  mvp: WebGLUniformLocation | null;
  mv: WebGLUniformLocation | null;
  normMat: WebGLUniformLocation | null;
  halfDepth: WebGLUniformLocation | null;
  finish: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
};

type WireLocations = {
  mvp: WebGLUniformLocation | null;
  halfDepth: WebGLUniformLocation | null;
};

type GlResources = {
  context: WebGLRenderingContext;
  progBg: WebGLProgram;
  progSolid: WebGLProgram;
  progWire: WebGLProgram;
  /** Shaders kept alive until the links are confirmed, then deleted. */
  shaders: WebGLShader[];
  /**
   * COMPLETION_STATUS_KHR when the driver can compile asynchronously.
   * Without it every status query is a synchronous, blocking compile.
   */
  completionStatus: number | null;
  ready: boolean;
  bgVbo: WebGLBuffer;
  vbo: WebGLBuffer;
  ibo: WebGLBuffer;
  wireVbo: WebGLBuffer;
  solidLoc: SolidLocations | null;
  wireLoc: WireLocations | null;
};

type LinkedProgram = { program: WebGLProgram; shaders: WebGLShader[] };

/**
 * Kick off compilation and linking without waiting for the driver.
 *
 * A synchronous `getProgramParameter(LINK_STATUS)` right after `linkProgram`
 * stalls the main thread for up to a second while D3D compiles the HLSL.
 * Status is checked later, once the driver reports completion, so the stall
 * never lands inside an animation frame.
 */
function startProgram(
  context: WebGLRenderingContext,
  vsSrc: string,
  fsSrc: string,
): LinkedProgram {
  const program = context.createProgram();
  if (!program) throw new Error("Unable to create program");
  const vs = context.createShader(context.VERTEX_SHADER);
  const fs = context.createShader(context.FRAGMENT_SHADER);
  if (!vs || !fs) throw new Error("Unable to create shader");
  context.shaderSource(vs, vsSrc);
  context.compileShader(vs);
  context.shaderSource(fs, fsSrc);
  context.compileShader(fs);
  context.attachShader(program, vs);
  context.attachShader(program, fs);
  context.bindAttribLocation(program, 0, "a_pos");
  context.linkProgram(program);
  return { program, shaders: [vs, fs] };
}

function initWebGL(context: WebGLRenderingContext, mesh: Logo3DMesh): GlResources {
  const parallel = context.getExtension("KHR_parallel_shader_compile") as
    | { COMPLETION_STATUS_KHR: number }
    | null;
  const completionStatus = parallel && parallel.COMPLETION_STATUS_KHR ? parallel.COMPLETION_STATUS_KHR : null;

  const bg = startProgram(context, BACKGROUND_VERTEX, BACKGROUND_FRAGMENT);
  const solid = startProgram(context, SOLID_VERTEX, SOLID_FRAGMENT);
  const wire = startProgram(context, WIRE_VERTEX, WIRE_FRAGMENT);
  const progBg = bg.program;
  const progSolid = solid.program;
  const progWire = wire.program;
  const shaders = [...bg.shaders, ...solid.shaders, ...wire.shaders];

  const bgVbo = context.createBuffer();
  context.bindBuffer(context.ARRAY_BUFFER, bgVbo);
  context.bufferData(
    context.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    context.STATIC_DRAW,
  );

  const vbo = context.createBuffer();
  context.bindBuffer(context.ARRAY_BUFFER, vbo);
  context.bufferData(context.ARRAY_BUFFER, mesh.vertData, context.STATIC_DRAW);

  const ibo = context.createBuffer();
  context.bindBuffer(context.ELEMENT_ARRAY_BUFFER, ibo);
  context.bufferData(context.ELEMENT_ARRAY_BUFFER, mesh.indexData, context.STATIC_DRAW);

  const wireVbo = context.createBuffer();
  context.bindBuffer(context.ARRAY_BUFFER, wireVbo);
  context.bufferData(context.ARRAY_BUFFER, mesh.wireData, context.STATIC_DRAW);

  context.enable(context.CULL_FACE);
  context.cullFace(context.BACK);

  return {
    context,
    progBg,
    progSolid,
    progWire,
    shaders,
    completionStatus,
    ready: false,
    bgVbo,
    vbo,
    ibo,
    wireVbo,
    solidLoc: null,
    wireLoc: null,
  };
}

/**
 * Returns true once all three programs are linked and their locations are
 * cached. Throws when a shader failed to compile or link.
 */
function preparePrograms(resources: GlResources): boolean {
  if (resources.ready) return true;
  const context = resources.context;
  if (resources.completionStatus !== null) {
    const completion = resources.completionStatus;
    const done =
      context.getProgramParameter(resources.progBg, completion) &&
      context.getProgramParameter(resources.progSolid, completion) &&
      context.getProgramParameter(resources.progWire, completion);
    if (!done) return false;
  }
  for (const shader of resources.shaders) {
    if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
      throw new Error(context.getShaderInfoLog(shader) || "Shader compile error");
    }
  }
  for (const program of [resources.progBg, resources.progSolid, resources.progWire]) {
    if (!context.getProgramParameter(program, context.LINK_STATUS)) {
      throw new Error(context.getProgramInfoLog(program) || "Program link error");
    }
  }
  const { progSolid, progWire } = resources;
  resources.solidLoc = {
    norm: context.getAttribLocation(progSolid, "a_norm"),
    part: context.getAttribLocation(progSolid, "a_part"),
    mvp: context.getUniformLocation(progSolid, "u_mvp"),
    mv: context.getUniformLocation(progSolid, "u_mv"),
    normMat: context.getUniformLocation(progSolid, "u_normMat"),
    halfDepth: context.getUniformLocation(progSolid, "u_halfDepth"),
    finish: context.getUniformLocation(progSolid, "u_finish"),
    time: context.getUniformLocation(progSolid, "u_time"),
  };
  resources.wireLoc = {
    mvp: context.getUniformLocation(progWire, "u_mvp"),
    halfDepth: context.getUniformLocation(progWire, "u_halfDepth"),
  };
  for (const shader of resources.shaders) context.deleteShader(shader);
  resources.shaders = [];
  resources.ready = true;
  return true;
}

function disposeGlResources(resources: GlResources) {
  const gl = resources.context;
  gl.deleteBuffer(resources.bgVbo);
  gl.deleteBuffer(resources.vbo);
  gl.deleteBuffer(resources.ibo);
  gl.deleteBuffer(resources.wireVbo);
  for (const shader of resources.shaders) gl.deleteShader(shader);
  gl.deleteProgram(resources.progBg);
  gl.deleteProgram(resources.progSolid);
  gl.deleteProgram(resources.progWire);
}

const Logo3DIntro = forwardRef<Logo3DHandle, Logo3DIntroProps>(function Logo3DIntro(
  { className = "" },
  ref,
) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const loopApiRef = useRef<LoopApi | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      setProgress(progress: number) {
        progressRef.current = Math.max(0, Math.min(1, progress));
      },
      reset() {
        progressRef.current = 0;
        loopApiRef.current?.reset();
      },
      start() {
        loopApiRef.current?.start();
      },
      freezeCamera() {
        loopApiRef.current?.freezeCamera();
      },
      renderOnce() {
        loopApiRef.current?.renderOnce();
      },
      stop() {
        loopApiRef.current?.stop();
      },
    }),
    [],
  );

  useEffect(() => {
    const wrap = wrapRef.current;
    const glCanvas = glCanvasRef.current;
    const fbCanvas = fallbackCanvasRef.current;
    if (!wrap || !glCanvas || !fbCanvas) return;

    const mesh = buildLogo3DMesh(LOGO3D_DATA);
    const camera = createCamera();

    let vpWidth = window.innerWidth || 1280;
    let vpHeight = window.innerHeight || 800;
    // The emblem is a soft, dark, glowing object; 1.5x is visually
    // indistinguishable from 2x while cutting fragment work by ~44%.
    let dprCap = 1.5;

    const syncCanvasSize = (canvas: HTMLCanvasElement) => {
      vpWidth = window.innerWidth || 1280;
      vpHeight = window.innerHeight || 800;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const pxW = Math.max(2, Math.round(vpWidth * dpr));
      const pxH = Math.max(2, Math.round(vpHeight * dpr));
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
      }
    };

    let gl: WebGLRenderingContext | null = null;
    try {
      const opts: WebGLContextAttributes = {
        antialias: true,
        alpha: false,
        depth: true,
        stencil: false,
        // Not preserved: the cut snapshot re-renders one frame and copies it
        // in the same task, which is far cheaper than copying every frame.
        preserveDrawingBuffer: false,
      };
      gl =
        (glCanvas.getContext("webgl2", opts) as WebGLRenderingContext | null) ||
        (glCanvas.getContext("webgl", opts) as WebGLRenderingContext | null) ||
        (glCanvas.getContext("experimental-webgl", opts) as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    let glResources: GlResources | null = null;
    if (gl) {
      try {
        glResources = initWebGL(gl, mesh);
      } catch {
        gl = null;
        glResources = null;
      }
    }

    let useFallback2D = !gl || !glResources;
    let ctx2d: CanvasRenderingContext2D | null = null;

    const switchToFallback2D = () => {
      useFallback2D = true;
      dprCap = 1;
      glCanvas.style.display = "none";
      fbCanvas.style.display = "block";
      ctx2d = ctx2d || fbCanvas.getContext("2d");
      syncCanvasSize(fbCanvas);
    };

    if (useFallback2D) {
      switchToFallback2D();
    } else {
      glCanvas.style.display = "block";
      fbCanvas.style.display = "none";
    }

    glCanvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      switchToFallback2D();
    });

    const projMat = new Float32Array(16);
    const mvMat = new Float32Array(16);
    const mvpMat = new Float32Array(16);
    const normMat = new Float32Array(9);

    const numParts = mesh.parts.length;
    const partMvMats = Array.from({ length: numParts }, () => new Float32Array(16));
    const partMvpMats = Array.from({ length: numParts }, () => new Float32Array(16));
    const partNormMats = Array.from({ length: numParts }, () => new Float32Array(9));
    const tmpPartMat = new Float32Array(16);

    const updatePartTransforms = (globalProgress: number) => {
      for (let s = 0; s < numParts; s++) {
        const p = mesh.parts[s];
        const localT = Math.max(0.0, Math.min(1.0, (globalProgress - p.delay) / p.span));
        const u = localT >= 1.0 ? 0.0 : Math.pow(1.0 - localT, 3.2);

        if (u <= 1e-6) {
          partMvMats[s].set(mvMat);
          partMvpMats[s].set(mvpMat);
          partNormMats[s].set(normMat);
        } else {
          const theta = p.spinAngle * u;
          const c = Math.cos(theta);
          const sn = Math.sin(theta);
          const t1 = 1.0 - c;
          const ax = p.ax;
          const ay = p.ay;
          const az = p.az;

          const r00 = c + ax * ax * t1;
          const r10 = ay * ax * t1 + az * sn;
          const r20 = az * ax * t1 - ay * sn;
          const r01 = ax * ay * t1 - az * sn;
          const r11 = c + ay * ay * t1;
          const r21 = az * ay * t1 + ax * sn;
          const r02 = ax * az * t1 + ay * sn;
          const r12 = ay * az * t1 - ax * sn;
          const r22 = c + az * az * t1;

          tmpPartMat[0] = r00;
          tmpPartMat[1] = r10;
          tmpPartMat[2] = r20;
          tmpPartMat[3] = 0.0;
          tmpPartMat[4] = r01;
          tmpPartMat[5] = r11;
          tmpPartMat[6] = r21;
          tmpPartMat[7] = 0.0;
          tmpPartMat[8] = r02;
          tmpPartMat[9] = r12;
          tmpPartMat[10] = r22;
          tmpPartMat[11] = 0.0;
          tmpPartMat[12] = p.cx + p.offX * u - (r00 * p.cx + r01 * p.cy);
          tmpPartMat[13] = p.cy + p.offY * u - (r10 * p.cx + r11 * p.cy);
          tmpPartMat[14] = p.offZ * u - (r20 * p.cx + r21 * p.cy);
          tmpPartMat[15] = 1.0;

          const pmv = partMvMats[s];
          mat4Mul(pmv, mvMat, tmpPartMat);
          mat4Mul(partMvpMats[s], projMat, pmv);

          const pn = partNormMats[s];
          pn[0] = pmv[0];
          pn[1] = pmv[1];
          pn[2] = pmv[2];
          pn[3] = pmv[4];
          pn[4] = pmv[5];
          pn[5] = pmv[6];
          pn[6] = pmv[8];
          pn[7] = pmv[9];
          pn[8] = pmv[10];
        }
      }
    };

    const renderFallback2D = (now: number, halfDepth: number) => {
      if (!ctx2d) switchToFallback2D();
      if (!ctx2d) return;

      syncCanvasSize(fbCanvas);
      const W = fbCanvas.width;
      const H = fbCanvas.height;

      const bgGrad = ctx2d.createRadialGradient(
        W * 0.5,
        H * 0.45,
        W * 0.04,
        W * 0.5,
        H * 0.5,
        Math.max(W, H) * 0.68,
      );
      bgGrad.addColorStop(0, "#141820");
      bgGrad.addColorStop(0.52, "#080a0e");
      bgGrad.addColorStop(1, "#050608");
      ctx2d.fillStyle = bgGrad;
      ctx2d.fillRect(0, 0, W, H);

      const f = 1.0 / Math.tan((17.0 * Math.PI) / 180.0);
      const aspect = W / Math.max(1, H);
      const scaleX = (f / aspect) * W * 0.5;
      const scaleY = f * H * 0.5;
      const halfW = W * 0.5;
      const halfH = H * 0.5;

      const m0 = mvMat[0];
      const m1 = mvMat[1];
      const m2 = mvMat[2];
      const m4 = mvMat[4];
      const m5 = mvMat[5];
      const m6 = mvMat[6];
      const m8 = mvMat[8];
      const m9 = mvMat[9];
      const m10 = mvMat[10];
      const tx = mvMat[12];
      const ty = mvMat[13];

      const projX = (vx: number, vz: number) => halfW + (vx / -vz) * scaleX;
      const projY = (vy: number, vz: number) => halfH - (vy / -vz) * scaleY;

      const drawList: Array<{ z: number; pts: number[]; col: string }> = [];
      const quads = mesh.wallQuads;
      const dFront = Z_RIM * halfDepth;
      const dBack = -Z_RIM * halfDepth;

      const shadeFacetRGB = (
        vnx: number,
        vny: number,
        vnz: number,
        ridge: number,
        isPrism: boolean,
      ) => {
        const ndlKey = Math.max(0, -0.56 * vnx + 0.58 * vny + 0.59 * vnz);
        const ndlBlue = Math.max(0, 0.62 * vnx + 0.26 * vny + 0.74 * vnz);
        const ndlIce = Math.max(0, 0.36 * vnx - 0.58 * vny + 0.73 * vnz);
        const specKey = Math.pow(Math.max(0, -0.32 * vnx + 0.34 * vny + 0.88 * vnz), 22);
        const specBlue = Math.pow(Math.max(0, 0.35 * vnx + 0.15 * vny + 0.92 * vnz), 16);

        const base = 24 + 92 * ndlKey + 42 * ndlBlue + 26 * ndlIce + 115 * specKey + 14 * ridge;
        let r = base * 0.92;
        let g = base * 0.98;
        let b = base * 1.08;

        if (isPrism) {
          const blueAmt = 0.35 + 0.65 * ndlBlue + 0.45 * ndlIce + 0.85 * specBlue;
          r += 16 * blueAmt;
          g += 54 * blueAmt;
          b += 106 * blueAmt;
        }

        return `rgb(${Math.min(255, r | 0)},${Math.min(255, g | 0)},${Math.min(255, b | 0)})`;
      };

      // Side walls
      for (let i = 0; i < quads.length; i++) {
        const q = quads[i];
        const pm = partMvMats[q.part];
        const pm0 = pm[0];
        const pm1 = pm[1];
        const pm2 = pm[2];
        const pm4 = pm[4];
        const pm5 = pm[5];
        const pm6 = pm[6];
        const pm8 = pm[8];
        const pm9 = pm[9];
        const pm10 = pm[10];
        const ptx = pm[12];
        const pty = pm[13];
        const ptz = pm[14];

        const vnx = pm0 * q.nx + pm4 * q.ny;
        const vny = pm1 * q.nx + pm5 * q.ny;
        const vnz = pm2 * q.nx + pm6 * q.ny;

        const mx = 0.5 * (q.x0 + q.x1);
        const my = 0.5 * (q.y0 + q.y1);
        const mvx = pm0 * mx + pm4 * my + ptx;
        const mvy = pm1 * mx + pm5 * my + pty;
        const mvz = pm2 * mx + pm6 * my + ptz;

        if (vnx * -mvx + vny * -mvy + vnz * -mvz <= 0.0) continue;

        const ax = pm0 * q.x0 + pm4 * q.y0 + pm8 * dFront + ptx;
        const ay = pm1 * q.x0 + pm5 * q.y0 + pm9 * dFront + pty;
        const az = pm2 * q.x0 + pm6 * q.y0 + pm10 * dFront + ptz;

        const bx = pm0 * q.x0 + pm4 * q.y0 + pm8 * dBack + ptx;
        const by = pm1 * q.x0 + pm5 * q.y0 + pm9 * dBack + pty;
        const bz = pm2 * q.x0 + pm6 * q.y0 + pm10 * dBack + ptz;

        const cx = pm0 * q.x1 + pm4 * q.y1 + pm8 * dBack + ptx;
        const cy = pm1 * q.x1 + pm5 * q.y1 + pm9 * dBack + pty;
        const cz = pm2 * q.x1 + pm6 * q.y1 + pm10 * dBack + ptz;

        const dx = pm0 * q.x1 + pm4 * q.y1 + pm8 * dFront + ptx;
        const dy = pm1 * q.x1 + pm5 * q.y1 + pm9 * dFront + pty;
        const dz = pm2 * q.x1 + pm6 * q.y1 + pm10 * dFront + ptz;

        if (az >= -2 || bz >= -2 || cz >= -2 || dz >= -2) continue;

        drawList.push({
          z: 0.25 * (az + bz + cz + dz),
          pts: [
            projX(ax, az),
            projY(ay, az),
            projX(bx, bz),
            projY(by, bz),
            projX(cx, cz),
            projY(cy, cz),
            projX(dx, dz),
            projY(dy, dz),
          ],
          col: shadeFacetRGB(vnx, vny, vnz, 0.2, true),
        });
      }

      // Chiseled cap facets (front & back)
      const zScale = halfDepth / REF_HALF_DEPTH;
      const facets = mesh.capFacets2D;

      for (let i = 0; i < facets.length; i++) {
        const fc = facets[i];
        const pm = partMvMats[fc.part];
        const pm0 = pm[0];
        const pm1 = pm[1];
        const pm2 = pm[2];
        const pm4 = pm[4];
        const pm5 = pm[5];
        const pm6 = pm[6];
        const pm8 = pm[8];
        const pm9 = pm[9];
        const pm10 = pm[10];
        const ptx = pm[12];
        const pty = pm[13];
        const ptz = pm[14];

        for (let zSign = -1; zSign <= 1; zSign += 2) {
          let onx = fc.nx * zScale;
          let ony = fc.ny * zScale;
          let onz = fc.nz * zSign;
          const nl = Math.hypot(onx, ony, onz) || 1.0;
          onx /= nl;
          ony /= nl;
          onz /= nl;

          const vnx = pm0 * onx + pm4 * ony + pm8 * onz;
          const vny = pm1 * onx + pm5 * ony + pm9 * onz;
          const vnz = pm2 * onx + pm6 * ony + pm10 * onz;

          const z0 = fc.z0 * halfDepth * zSign;
          const z1 = fc.z1 * halfDepth * zSign;
          const z2 = fc.z2 * halfDepth * zSign;

          const ax = pm0 * fc.x0 + pm4 * fc.y0 + pm8 * z0 + ptx;
          const ay = pm1 * fc.x0 + pm5 * fc.y0 + pm9 * z0 + pty;
          const az = pm2 * fc.x0 + pm6 * fc.y0 + pm10 * z0 + ptz;

          if (vnx * -ax + vny * -ay + vnz * -az <= 0.0) continue;

          const bx = pm0 * fc.x1 + pm4 * fc.y1 + pm8 * z1 + ptx;
          const by = pm1 * fc.x1 + pm5 * fc.y1 + pm9 * z1 + pty;
          const bz = pm2 * fc.x1 + pm6 * fc.y1 + pm10 * z1 + ptz;

          const cx = pm0 * fc.x2 + pm4 * fc.y2 + pm8 * z2 + ptx;
          const cy = pm1 * fc.x2 + pm5 * fc.y2 + pm9 * z2 + pty;
          const cz = pm2 * fc.x2 + pm6 * fc.y2 + pm10 * z2 + ptz;

          if (az >= -2 || bz >= -2 || cz >= -2) continue;

          drawList.push({
            z: (az + bz + cz) * 0.3333 + 0.08,
            pts: [
              projX(ax, az),
              projY(ay, az),
              projX(bx, bz),
              projY(by, bz),
              projX(cx, cz),
              projY(cy, cz),
            ],
            col: shadeFacetRGB(vnx, vny, vnz, fc.isDiamond ? 0.95 : fc.ridge, true),
          });
        }
      }

      drawList.sort((a, b) => a.z - b.z);

      ctx2d.lineJoin = "round";
      ctx2d.lineWidth = 0.55;

      for (let i = 0; i < drawList.length; i++) {
        const item = drawList[i];
        const p = item.pts;
        ctx2d.beginPath();
        ctx2d.moveTo(p[0], p[1]);
        for (let k = 2; k < p.length; k += 2) {
          ctx2d.lineTo(p[k], p[k + 1]);
        }
        ctx2d.closePath();
        ctx2d.fillStyle = item.col;
        ctx2d.strokeStyle = item.col;
        ctx2d.fill();
        ctx2d.stroke();
      }
    };

    let rafId: number | null = null;
    let lastTime = performance.now();
    let lastFallbackDraw = 0;
    let verifiedWebGL = false;
    let running = true;
    let cameraFrozen = false;

    const verifyWebGLRender = () => {
      if (!gl || gl.isContextLost()) return false;
      const w = glCanvas.width;
      const h = glCanvas.height;
      if (w < 16 || h < 16) return true;
      try {
        // One blocking readback instead of 25: sample a wide band through the
        // middle of the emblem. A real render always shows contrast there.
        const bandH = Math.max(2, Math.round(h * 0.16));
        const buf = new Uint8Array(w * bandH * 4);
        gl.readPixels(0, Math.round((h - bandH) * 0.5), w, bandH, gl.RGBA, gl.UNSIGNED_BYTE, buf);
        let minLum = 9999;
        let maxLum = -1;
        for (let i = 0; i < buf.length; i += 4 * 23) {
          const lum = buf[i] + buf[i + 1] + buf[i + 2];
          if (lum < minLum) minLum = lum;
          if (lum > maxLum) maxLum = lum;
        }
        verifiedWebGL = true;
        return maxLum - minLum > 25 && maxLum > 50;
      } catch {
        verifiedWebGL = true;
        return false;
      }
    };

    const drawScene = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) * 0.001));
      lastTime = now;

      const globalProgress = progressRef.current;
      const isAssembling = globalProgress < 1.0;

      if (!isAssembling && !cameraFrozen) {
        // Slow turntable drift during the settle beat before the eagle cut
        camera.targetYaw += dt * 0.16;
      }

      const ease = 1.0 - Math.exp(-16.0 * (dt || 0.016));
      camera.yaw += (camera.targetYaw - camera.yaw) * ease;
      camera.pitch += (camera.targetPitch - camera.pitch) * ease;
      camera.zoom += (camera.targetZoom - camera.zoom) * ease;
      camera.panX += (camera.targetPanX - camera.panX) * ease;
      camera.panY += (camera.targetPanY - camera.panY) * ease;

      const activeCanvas = useFallback2D ? fbCanvas : glCanvas;
      syncCanvasSize(activeCanvas);

      const aspect = activeCanvas.width / Math.max(1, activeCanvas.height);
      const fov = (34.0 * Math.PI) / 180.0;
      const fitScale = aspect < 1.0 ? 1.0 / Math.max(0.35, aspect) : 1.0;
      const assemblePullback = isAssembling
        ? 1.0 + 0.28 * Math.pow(1.0 - globalProgress, 2.2)
        : 1.0;
      const camDist = 305.0 * fitScale * camera.zoom * assemblePullback;

      mat4Perspective(projMat, fov, aspect, 6.0, 3000.0);

      const cy = Math.cos(camera.yaw);
      const sy = Math.sin(camera.yaw);
      const cp = Math.cos(camera.pitch);
      const sp = Math.sin(camera.pitch);

      mvMat[0] = cy;
      mvMat[1] = sp * sy;
      mvMat[2] = -cp * sy;
      mvMat[3] = 0.0;

      mvMat[4] = 0.0;
      mvMat[5] = cp;
      mvMat[6] = sp;
      mvMat[7] = 0.0;

      mvMat[8] = sy;
      mvMat[9] = -sp * cy;
      mvMat[10] = cp * cy;
      mvMat[11] = 0.0;

      mvMat[12] = camera.panX;
      mvMat[13] = camera.panY;
      mvMat[14] = -camDist;
      mvMat[15] = 1.0;

      normMat[0] = mvMat[0];
      normMat[1] = mvMat[1];
      normMat[2] = mvMat[2];
      normMat[3] = mvMat[4];
      normMat[4] = mvMat[5];
      normMat[5] = mvMat[6];
      normMat[6] = mvMat[8];
      normMat[7] = mvMat[9];
      normMat[8] = mvMat[10];

      mat4Mul(mvpMat, projMat, mvMat);
      updatePartTransforms(globalProgress);

      const halfDepth = camera.depthMm * 0.5;

      if (!useFallback2D && gl && glResources) {
        if (!glResources.ready) {
          let ready = false;
          try {
            ready = preparePrograms(glResources);
          } catch {
            switchToFallback2D();
            renderFallback2D(now, halfDepth);
            return;
          }
          // Still compiling: skip this frame. The overlay's stage is black,
          // so a few empty frames are invisible, while waiting on the driver
          // here would freeze the whole tab.
          if (!ready) return;
        }
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        gl.clearColor(0.02, 0.024, 0.031, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        // Brand sheet jet-black studio backdrop
        gl.disable(gl.DEPTH_TEST);
        gl.depthMask(false);
        gl.disable(gl.CULL_FACE);
        gl.useProgram(glResources.progBg);
        gl.bindBuffer(gl.ARRAY_BUFFER, glResources.bgVbo);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LEQUAL);
        gl.depthMask(true);
        gl.enable(gl.CULL_FACE);
        gl.cullFace(gl.BACK);

        const sLoc = glResources.solidLoc;
        if (!sLoc) return;
        gl.useProgram(glResources.progSolid);
        gl.uniform1f(sLoc.halfDepth, halfDepth);
        gl.uniform1i(sLoc.finish, 0);
        gl.uniform1f(sLoc.time, now * 0.001);

        gl.bindBuffer(gl.ARRAY_BUFFER, glResources.vbo);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, glResources.ibo);

        const stride = 28;
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
        if (sLoc.norm >= 0) {
          gl.enableVertexAttribArray(sLoc.norm);
          gl.vertexAttribPointer(sLoc.norm, 3, gl.FLOAT, false, stride, 12);
        }
        if (sLoc.part >= 0) {
          gl.enableVertexAttribArray(sLoc.part);
          gl.vertexAttribPointer(sLoc.part, 1, gl.FLOAT, false, stride, 24);
        }

        if (!isAssembling) {
          gl.uniformMatrix4fv(sLoc.mvp, false, mvpMat);
          gl.uniformMatrix4fv(sLoc.mv, false, mvMat);
          gl.uniformMatrix3fv(sLoc.normMat, false, normMat);
          gl.drawElements(gl.TRIANGLES, mesh.indexCount, gl.UNSIGNED_SHORT, 0);
        } else {
          for (let s = 0; s < numParts; s++) {
            const p = mesh.parts[s];
            gl.uniformMatrix4fv(sLoc.mvp, false, partMvpMats[s]);
            gl.uniformMatrix4fv(sLoc.mv, false, partMvMats[s]);
            gl.uniformMatrix3fv(sLoc.normMat, false, partNormMats[s]);
            gl.drawElements(gl.TRIANGLES, p.indexCount, gl.UNSIGNED_SHORT, p.indexByteOffset);
          }
        }

        if (sLoc.norm >= 0) gl.disableVertexAttribArray(sLoc.norm);
        if (sLoc.part >= 0) gl.disableVertexAttribArray(sLoc.part);

        if (!verifiedWebGL && globalProgress >= 0.7) {
          if (!verifyWebGLRender()) {
            switchToFallback2D();
            renderFallback2D(now, halfDepth);
          }
        }
      } else {
        // The 2D fallback is CPU-bound; 30fps keeps it usable.
        if (now - lastFallbackDraw >= 33) {
          lastFallbackDraw = now;
          renderFallback2D(now, halfDepth);
        }
      }
    };

    const renderFrame = (now: number) => {
      if (!running) return;
      drawScene(now);
      rafId = requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      if (running && rafId !== null) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    loopApiRef.current = {
      reset() {
        Object.assign(camera, createCamera());
        cameraFrozen = false;
        lastTime = performance.now();
      },
      start() {
        lastTime = performance.now();
        startLoop();
      },
      freezeCamera() {
        cameraFrozen = true;
      },
      renderOnce() {
        // The drawing buffer is not preserved, so this must always draw a
        // real frame. Compilation finished long before the cut, but link
        // synchronously here as a safety net.
        if (gl && glResources && !glResources.ready) {
          try {
            preparePrograms(glResources);
          } catch {
            switchToFallback2D();
          }
        }
        if (!glResources && !ctx2d) return;
        drawScene(performance.now());
      },
      stop() {
        stopLoop();
      },
    };

    // Draw the exploded emblem as soon as the component mounts. The timeline
    // itself still waits for hydration to settle, but the loading wait should
    // show the emblem instead of a frozen black rectangle.
    startLoop();

    const onResize = () => {      syncCanvasSize(useFallback2D ? fbCanvas : glCanvas);
    };
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
      loopApiRef.current = null;
      window.removeEventListener("resize", onResize);
      if (glResources) {
        disposeGlResources(glResources);
        glResources = null;
      }
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      data-intro-3d
      className={`pointer-events-none fixed inset-0 z-[120] ${className}`}
      aria-hidden="true"
    >
      <canvas ref={glCanvasRef} className="absolute inset-0 block h-full w-full" />
      <canvas
        ref={fallbackCanvasRef}
        className="absolute inset-0 block h-full w-full"
        style={{ display: "none" }}
      />
    </div>
  );
});

export default Logo3DIntro;
