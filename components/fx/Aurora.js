"use client";

import { useEffect, useRef } from "react";
import styles from "./fx.module.css";

// Fondo vivo: aurora con los colores del logo y una malla de puntos que se
// enciende cerca del cursor. Un solo dibujo en la tarjeta gráfica, sin librerías.
const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
const FRAGMENT = `
precision highp float;
uniform vec2 uSize; uniform float uTime; uniform vec2 uMouse; uniform float uScroll; uniform float uPage; uniform float uHover;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.03 + 7.1) * 0.29 + noise(p * 4.1 + 3.7) * 0.16; }
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 uv = px / uSize.y;
  float t = uTime * 0.05;
  vec2 q = vec2(uv.x * 1.1, uv.y * 0.8 + uScroll * 0.00022);
  vec2 warp = vec2(fbm(q * 1.6 + t), fbm(q * 1.6 - t + 5.2));
  float field = fbm(q * 1.4 + warp * 1.7 + vec2(t * 0.8, -t * 0.5));
  float band = smoothstep(0.34, 0.86, field);
  float vein = pow(1.0 - abs(field - 0.52) * 2.0, 14.0);
  vec3 cyan = vec3(0.10, 0.62, 0.95), blue = vec3(0.06, 0.24, 0.92), violet = vec3(0.40, 0.20, 0.92);
  float hue = clamp(0.5 + 0.5 * sin(uPage * 6.2831 + uv.x * 1.4 + warp.x * 2.0), 0.0, 1.0);
  vec3 tint = hue < 0.5 ? mix(cyan, blue, hue * 2.0) : mix(blue, violet, hue * 2.0 - 1.0);
  vec3 color = vec3(0.0235, 0.039, 0.078) + tint * band * 0.27 + tint * vein * 0.07;

  float near = distance(px, uMouse);
  float light = exp(-near * near / 62000.0) * uHover;
  color += mix(cyan, violet, 0.35) * light * 0.13;

  // Malla de puntos: se apartan un poco y brillan junto al cursor.
  vec2 g = vec2(px.x, px.y + uScroll * 0.35);
  vec2 away = (px - uMouse) / max(near, 1.0) * light * 7.0;
  vec2 cell = mod(g - away, 34.0) - 17.0;
  float dot_ = 1.0 - smoothstep(0.7, 1.7 + light * 1.5, length(cell));
  float twinkle = 0.55 + 0.45 * sin(uTime * 0.8 + hash(floor((g - away) / 34.0)) * 40.0);
  color += dot_ * (vec3(0.30, 0.46, 0.70) * 0.17 * twinkle + vec3(0.45, 0.88, 1.0) * light * 0.42);
  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.008;
  gl_FragColor = vec4(color, 1.0);
}`;

export default function Aurora({ paused = false }) {
  const ref = useRef(null);
  const control = useRef(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    control.current?.();
  }, [paused]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1001px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const canvas = ref.current;
    let cleanup = null;

    function start() {
      if (cleanup || !media.matches || navigator.connection?.saveData) return;
      const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
      if (!gl || gl.isContextLost()) return;
      const program = gl.createProgram();
      [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      });
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      const u = Object.fromEntries(["uSize", "uTime", "uMouse", "uScroll", "uPage", "uHover"].map((n) => [n, gl.getUniformLocation(program, n)]));

      const mouse = { x: window.innerWidth * 0.7, y: 300, tx: window.innerWidth * 0.7, ty: 300, hover: 0, on: 0 };
      let frame = 0;
      let time = 20;
      let last = 0;
      let slow = 0;
      let count = 0;

      function draw() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        gl.uniform2f(u.uSize, canvas.width, canvas.height);
        gl.uniform1f(u.uTime, time);
        gl.uniform2f(u.uMouse, mouse.x, mouse.y);
        gl.uniform1f(u.uScroll, window.scrollY);
        gl.uniform1f(u.uPage, max > 0 ? window.scrollY / max : 0);
        gl.uniform1f(u.uHover, mouse.hover);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      function tick(now) {
        frame = requestAnimationFrame(tick);
        const delta = last ? now - last : 16;
        last = now;
        const step = Math.min(delta, 50) / 1000;
        time += step;
        const ease = 1 - Math.exp(-step * 7);
        mouse.x += (mouse.tx - mouse.x) * ease;
        mouse.y += (mouse.ty - mouse.y) * ease;
        mouse.hover += (mouse.on - mouse.hover) * ease;
        draw();
        count += 1;
        if (count > 20 && delta < 400) slow = slow * 0.95 + delta * 0.05;
        if (count > 120 && slow > 38) stop(); // Equipo lento: queda fijo el último cuadro.
      }
      let stopped = false;
      const halt = () => { cancelAnimationFrame(frame); frame = 0; last = 0; };
      const stop = () => { stopped = true; halt(); };
      const sync = () => {
        if (stopped || document.hidden || pausedRef.current) halt();
        else if (!frame) frame = requestAnimationFrame(tick);
      };
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);
        draw();
      };
      const move = (event) => { mouse.tx = event.clientX; mouse.ty = event.clientY; mouse.on = 1; };
      const leave = () => { mouse.on = 0; };
      const lost = (event) => { event.preventDefault(); stop(); canvas.dataset.ready = "false"; };

      resize();
      sync();
      canvas.dataset.ready = "true";
      control.current = sync;
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      document.addEventListener("visibilitychange", sync);
      canvas.addEventListener("webglcontextlost", lost);
      cleanup = () => {
        halt();
        control.current = null;
        canvas.dataset.ready = "false";
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.removeEventListener("visibilitychange", sync);
        canvas.removeEventListener("webglcontextlost", lost);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        cleanup = null;
      };
    }
    const change = () => (media.matches ? start() : cleanup?.());
    start();
    media.addEventListener("change", change);
    return () => { media.removeEventListener("change", change); cleanup?.(); };
  }, []);

  return <canvas ref={ref} className={styles.aurora} aria-hidden="true" />;
}
