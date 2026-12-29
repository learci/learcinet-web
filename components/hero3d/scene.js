import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CustomBlending,
  BackSide, FrontSide, ExtrudeGeometry, Group, LessEqualDepth, Mesh,
  OneFactor, OneMinusSrcAlphaFactor, Path, PerspectiveCamera, Points, Scene, ShaderMaterial, Shape,
  Vector2, Vector3, WebGLRenderer,
} from "three";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// ───────────── Material de cristal y cromo ─────────────
// Las luces de estudio están calculadas en el propio material: no se
// descargan texturas y se puede dibujar rápido en equipos normales.
const vertexShader = /* glsl */ `
  attribute vec2 aFlow;
  attribute float aChrome;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  varying vec2 vFlow;
  varying float vChrome;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = cameraPosition - world.xyz;
    vPos = position;
    vFlow = aFlow;
    vChrome = aChrome;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uPass;   // 0 caras traseras, 1 interior, 2 frente
  uniform float uLogo;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;
  varying vec2 vFlow;
  varying float vChrome;

  float box(vec2 p, vec2 center, vec2 size, float soft) {
    vec2 d = abs(p - center) - size;
    return (1.0 - smoothstep(-soft, soft, d.x)) * (1.0 - smoothstep(-soft, soft, d.y));
  }

  // Estudio virtual: luz principal arriba, tira fría a la izquierda,
  // tira violeta a la derecha y rebote azul abajo.
  vec3 studio(vec3 d) {
    vec3 c = mix(vec3(0.004, 0.009, 0.026), vec3(0.012, 0.045, 0.15), smoothstep(-0.9, 0.7, d.y));
    if (d.y > 0.02) {
      vec2 p = d.xz / d.y;
      c += vec3(1.0, 1.05, 1.15) * 1.7 * box(p, vec2(-0.55, 0.55), vec2(0.6, 0.34), 0.16);
      c += vec3(0.5, 0.75, 1.2) * 0.9 * box(p, vec2(1.5, 0.2), vec2(0.22, 1.1), 0.14);
    }
    if (d.x < -0.02) {
      vec2 p = d.yz / -d.x;
      c += vec3(0.12, 0.72, 1.25) * 1.3 * box(p, vec2(-0.1, 0.45), vec2(0.9, 0.12), 0.1);
    }
    if (d.x > 0.02) {
      vec2 p = d.yz / d.x;
      c += vec3(0.58, 0.4, 1.3) * 1.35 * box(p, vec2(0.05, 0.5), vec2(1.0, 0.14), 0.1);
    }
    if (d.y < -0.02) {
      vec2 p = d.xz / -d.y;
      c += vec3(0.03, 0.25, 0.95) * 0.9 * box(p, vec2(0.1, 0.4), vec2(0.9, 0.45), 0.4);
    }
    return c;
  }

  float wave(vec2 p) {
    float t = uTime * 0.45;
    float a = 0.0;
    for (int i = 0; i < 4; i++) {
      float k = float(i) + 1.0;
      p += vec2(sin(p.y * 1.7 + t * (0.7 + k * 0.13) + k), cos(p.x * 1.5 - t * (0.5 + k * 0.17) + k * 2.0)) * 0.55;
      a += pow(abs(1.0 / (1.0 + 7.0 * abs(sin(p.x + p.y * 0.6)))), 1.25);
    }
    return a * 0.25;
  }

  void main() {
    vec3 V = normalize(vView);
    vec3 N = normalize(vNormal);
    if (!gl_FrontFacing) N = -N;
    float facing = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - facing, 3.2);

    // Color de marca: celeste → azul → violeta.
    float g = uLogo > 0.5 ? smoothstep(-1.5, 1.5, vPos.x - vPos.y * 0.25) : 0.5 + 0.5 * sin(vFlow.x * 6.2831 * 2.0 + 0.6);
    vec3 brand = g < 0.5
      ? mix(vec3(0.02, 0.60, 1.0), vec3(0.015, 0.20, 1.0), g * 2.0)
      : mix(vec3(0.015, 0.20, 1.0), vec3(0.32, 0.16, 1.0), g * 2.0 - 1.0);

    vec3 R = reflect(-V, N);
    vec3 reflection = studio(R);

    // Refracción con una ligera separación de color, como un prisma.
    vec3 glass = vec3(
      studio(refract(-V, N, 0.70)).r,
      studio(refract(-V, N, 0.68)).g,
      studio(refract(-V, N, 0.66)).b
    );

    vec2 flow = uLogo > 0.5 ? vPos.xy * 2.1 : vec2(vFlow.x * 46.0, vFlow.y * 5.0);
    float energy = wave(flow);
    vec3 glow = brand * (mix(0.03, 0.17, uLogo) + energy * 1.25) + vec3(0.2, 0.7, 1.0) * pow(energy, 3.0) * 4.0;

    // Destello que recorre el logo de lado a lado.
    float sweep = vPos.x + vPos.y * 0.45 - (mod(uTime * 0.55, 5.0) - 2.5);
    glow += uLogo * vec3(0.55, 0.8, 1.1) * exp(-sweep * sweep * 26.0) * 0.75;

    if (uPass < 0.5) {
      vec3 c = glow * 0.42 + glass * 0.25 + brand * fresnel * 0.55;
      gl_FragColor = vec4(c, 0.0);
    } else if (uPass < 1.5) {
      vec3 c = glow * 0.10 + reflection * 0.10 + brand * fresnel * 0.35;
      gl_FragColor = vec4(c, 0.0);
    } else {
      float chrome = smoothstep(0.15, 0.75, vChrome);
      vec3 metal = reflection * vec3(0.92, 0.97, 1.08) + brand * 0.03;
      vec3 crystal = glow * (0.3 + 0.35 * facing) + glass * 0.3 + reflection * (0.3 + 0.9 * fresnel);
      vec3 c = mix(crystal, metal, chrome);
      c += mix(brand, vec3(0.62, 0.8, 1.3), 0.45) * pow(1.0 - facing, 4.5) * 1.5;
      float alpha = mix(0.38 + 0.4 * fresnel, 0.95, chrome);
      gl_FragColor = vec4(c, alpha);
    }
    gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb * 1.35);
    gl_FragColor.rgb = pow(gl_FragColor.rgb, vec3(1.0 / 1.45));
    if (uPass < 1.5) gl_FragColor.rgb *= uPass < 0.5 ? 0.55 : 0.28;
  }
`;

// ───────────── Formas ─────────────
function knotGeometry() {
  const along = 640;
  const around = 36;
  // Nudo de cinco lazos, con volumen en Z para que cruce de verdad.
  const at = (u, target) => {
    const t = u * Math.PI * 2;
    const r = 1.14 + 0.5 * Math.cos(5 * t);
    return target.set(r * Math.cos(2 * t), r * Math.sin(2 * t), 0.44 * Math.sin(5 * t));
  };
  const tangent = new Vector3();
  const before = new Vector3();
  const position = [];
  const normal = [];
  const flow = [];
  const chrome = [];
  const index = [];
  const wide = 0.25;
  const thin = 0.075;
  const p = new Vector3();
  const n = new Vector3();
  const outward = new Vector3();
  const across = new Vector3();
  for (let i = 0; i <= along; i += 1) {
    const u = i / along;
    at(u, p);
    at(u + 0.0004, tangent).sub(at(u - 0.0004, before)).normalize();
    // La cinta sigue la superficie de un aro: cromo por fuera, cristal por dentro.
    const t = u * Math.PI * 2;
    outward.set(Math.cos(2 * t) * Math.cos(5 * t), Math.sin(2 * t) * Math.cos(5 * t), Math.sin(5 * t));
    outward.addScaledVector(tangent, -outward.dot(tangent)).normalize();
    across.crossVectors(tangent, outward).normalize();
    for (let j = 0; j <= around; j += 1) {
      const a = (j / around) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      position.push(
        p.x + outward.x * c * thin + across.x * s * wide,
        p.y + outward.y * c * thin + across.y * s * wide,
        p.z + outward.z * c * thin + across.z * s * wide,
      );
      n.copy(outward).multiplyScalar(c / thin).addScaledVector(across, s / wide).normalize();
      normal.push(n.x, n.y, n.z);
      flow.push(u, j / around);
      chrome.push(c);
      if (i < along && j < around) {
        const q = i * (around + 1) + j;
        index.push(q, q + 1, q + around + 1, q + 1, q + around + 2, q + around + 1);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  geometry.setAttribute("aFlow", new BufferAttribute(new Float32Array(flow), 2));
  geometry.setAttribute("aChrome", new BufferAttribute(new Float32Array(chrome), 1));
  geometry.setIndex(index);
  return geometry;
}

function logoGeometry(shapes) {
  const scale = 0.00355;
  const outline = (list) => {
    const out = [];
    for (let i = 0; i < list.length; i += 2) out.push(new Vector2(list[i] * scale, list[i + 1] * scale));
    return out;
  };
  const parts = shapes.map(([edge, ...holes]) => {
    const shape = new Shape(outline(edge));
    holes.forEach((hole) => shape.holes.push(new Path(outline(hole))));
    return new ExtrudeGeometry(shape, {
      depth: 0.2, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.018, bevelOffset: -0.012, bevelSegments: 4, curveSegments: 4,
    });
  });
  const merged = mergeGeometries(parts, false);
  parts.forEach((part) => part.dispose());
  merged.translate(0, 0, -0.1);
  // Las caras planas conservan su normal exacta; solo se suaviza el bisel.
  const flat = [];
  const pos = merged.attributes.position;
  const a = new Vector3();
  const b = new Vector3();
  const c = new Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1).sub(a);
    c.fromBufferAttribute(pos, i + 2).sub(a);
    const z = b.cross(c).normalize().z;
    flat.push(Math.abs(z) > 0.999 ? Math.sign(z) : 0);
  }
  const geometry = toCreasedNormals(merged, 0.7);
  flat.forEach((z, face) => {
    if (z) for (let k = 0; k < 3; k += 1) geometry.attributes.normal.setXYZ(face * 3 + k, 0, 0, z);
  });
  if (geometry !== merged) merged.dispose();
  const count = geometry.attributes.position.count;
  const flow = new Float32Array(count * 2);
  const chrome = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    // Bisel y costados en cromo; las caras quedan de cristal.
    chrome[i] = 1 - Math.abs(geometry.attributes.normal.getZ(i));
  }
  geometry.setAttribute("aFlow", new BufferAttribute(flow, 2));
  geometry.setAttribute("aChrome", new BufferAttribute(chrome, 1));
  return geometry;
}

function dust(total) {
  const position = new Float32Array(total * 3);
  const seed = new Float32Array(total);
  for (let i = 0; i < total; i += 1) {
    const r = 1.5 + Math.random() * 1.5;
    const a = Math.random() * Math.PI * 2;
    const z = Math.random() * 2 - 1;
    const k = Math.sqrt(1 - z * z);
    position.set([r * k * Math.cos(a), r * k * Math.sin(a), r * z * 0.8], i * 3);
    seed[i] = Math.random();
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(position, 3));
  geometry.setAttribute("aSeed", new BufferAttribute(seed, 1));
  return geometry;
}

// ───────────── Escena ─────────────
export function createHeroScene(canvas, { variant = "nudo", shapes = null, onSlow } = {}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  let ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, 0, 7.1);

  const isLogo = variant === "logo" && shapes;
  const geometry = isLogo ? logoGeometry(shapes) : knotGeometry();
  const time = { value: 0 };
  const material = (pass, options) => new ShaderMaterial({
    vertexShader, fragmentShader, transparent: true,
    uniforms: { uTime: time, uPass: { value: pass }, uLogo: { value: isLogo ? 1 : 0 } },
    blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    ...options,
  });
  const additive = { blendDst: OneFactor, depthWrite: false, depthTest: false };
  const materials = [
    material(0, { side: BackSide, ...additive }),
    material(1, { side: FrontSide, ...additive }),
    material(2, { side: FrontSide, colorWrite: false }),
    material(2, { side: FrontSide, depthWrite: false, depthFunc: LessEqualDepth }),
  ];
  const model = new Group();
  materials.forEach((m, i) => {
    m.transparent = true;
    const mesh = new Mesh(geometry, m);
    mesh.renderOrder = i;
    model.add(mesh);
  });
  scene.add(model);

  const dustGeometry = dust(130);
  const dustMaterial = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uTime: time, uRatio: { value: ratio } },
    vertexShader: /* glsl */ `
      attribute float aSeed; uniform float uTime; uniform float uRatio; varying float vA; varying float vS;
      void main() {
        vec3 p = position; p.y += sin(uTime * 0.3 + aSeed * 40.0) * 0.12;
        vec4 m = modelViewMatrix * vec4(p, 1.0);
        vS = aSeed; vA = 0.35 + 0.65 * abs(sin(uTime * 0.6 + aSeed * 30.0));
        gl_PointSize = (1.6 + aSeed * 3.0) * uRatio * 7.0 / -m.z;
        gl_Position = projectionMatrix * m;
      }`,
    fragmentShader: /* glsl */ `
      varying float vA; varying float vS;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(mix(vec3(0.3, 0.85, 1.0), vec3(0.6, 0.5, 1.0), vS), smoothstep(0.5, 0.0, d) * vA * 0.7);
      }`,
  });
  const particles = new Points(dustGeometry, dustMaterial);
  particles.renderOrder = 10;
  scene.add(particles);

  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const drag = { active: false, x: 0, y: 0, rx: 0, ry: 0, vx: 0, vy: 0 };
  let elapsed = 0;
  let last = 0;
  let playing = false;
  let slow = 0;
  let frames = 0;

  function pose() {
    if (isLogo) {
      model.rotation.set(
        -0.1 + Math.sin(elapsed * 0.45) * 0.09 + eased.y * 0.35 + drag.rx,
        Math.sin(elapsed * 0.5) * 0.48 + eased.x * 0.55 + drag.ry,
        Math.sin(elapsed * 0.3) * 0.03,
      );
      model.position.y = Math.sin(elapsed * 0.8) * 0.05;
    } else {
      model.rotation.set(
        -0.35 + Math.sin(elapsed * 0.35) * 0.22 + eased.y * 0.45 + drag.rx,
        0.35 + Math.sin(elapsed * 0.27) * 0.4 + eased.x * 0.6 + drag.ry,
        elapsed * 0.13,
      );
      model.position.y = Math.sin(elapsed * 0.7) * 0.05;
    }
    particles.rotation.y = elapsed * 0.05 + eased.x * 0.15;
    time.value = elapsed;
  }

  function render() {
    pose();
    renderer.render(scene, camera);
  }

  function tick(now) {
    const delta = last ? now - last : 16;
    last = now;
    const step = Math.min(delta, 50) / 1000;
    elapsed += step;
    const ease = 1 - Math.exp(-step * 4);
    eased.x += (pointer.x - eased.x) * ease;
    eased.y += (pointer.y - eased.y) * ease;
    if (!drag.active) {
      drag.ry += drag.vx;
      drag.rx += drag.vy;
      drag.vx *= 0.95;
      drag.vy *= 0.95;
      drag.rx *= 0.985;
      if (isLogo) drag.ry *= 0.975;
    }
    render();
    // Si el equipo no alcanza, baja la resolución y, si aún así no puede,
    // avisa para volver a la imagen fija.
    frames += 1;
    if (frames > 20 && delta < 400) slow = slow * 0.95 + delta * 0.05;
    if (frames > 90 && slow > 34) {
      if (ratio > 1) {
        ratio = 1;
        renderer.setPixelRatio(ratio);
        dustMaterial.uniforms.uRatio.value = ratio;
        frames = 0;
        slow = 0;
      } else {
        onSlow?.();
      }
    }
  }

  return {
    render,
    seek(value) { elapsed = value; render(); },
    setPointer(x, y) { pointer.x = x; pointer.y = y; eased.x = x; eased.y = y; },
    aim(x, y) { pointer.x = x; pointer.y = y; },
    play() {
      if (playing) return;
      playing = true;
      last = 0;
      renderer.setAnimationLoop(tick);
    },
    pause() {
      playing = false;
      renderer.setAnimationLoop(null);
    },
    resize(width, height) {
      if (!width || !height) return;
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    },
    dragStart(x, y) { Object.assign(drag, { active: true, x, y, vx: 0, vy: 0 }); },
    dragMove(x, y) {
      if (!drag.active) return;
      drag.vx = (x - drag.x) * 0.006;
      drag.vy = (y - drag.y) * 0.006;
      drag.ry += drag.vx;
      drag.rx += drag.vy;
      drag.x = x;
      drag.y = y;
    },
    dragEnd() { drag.active = false; },
    dispose() {
      renderer.setAnimationLoop(null);
      geometry.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
