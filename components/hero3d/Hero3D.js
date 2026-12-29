"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./hero3d.module.css";

// La imagen fija siempre se muestra primero. El 3D se descarga después de
// cargar la página y solo en computadoras con cursor; en celular, con ahorro
// de datos o con "reducir movimiento" se queda la imagen.
const CAN_RUN = "(min-width: 981px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function Hero3D({ variant = "logo", paused = false }) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) scene.current?.pause();
    else scene.current?.sync();
  }, [paused]);

  useEffect(() => {
    const media = window.matchMedia(CAN_RUN);
    let stop = null;
    let cancelled = false;
    let idle = 0;
    let timer = 0;

    async function start() {
      if (cancelled || stop || !media.matches || navigator.connection?.saveData) return;
      const node = canvas.current;
      if (!node) return;
      let api;
      try {
        const [{ createHeroScene }, shapes] = await Promise.all([
          import("./scene"),
          variant === "logo" ? import("./logoShapes") : null,
        ]);
        if (cancelled || stop || !media.matches) return;
        api = createHeroScene(node, { variant, shapes: shapes?.default, onSlow: () => end() });
      } catch {
        return; // Sin WebGL se queda la imagen.
      }

      let visible = true;
      const sync = () => {
        if (visible && !document.hidden && !pausedRef.current) api.play();
        else api.pause();
      };
      const move = (event) => {
        if (pausedRef.current) return;
        api.aim((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
        api.dragMove(event.clientX, event.clientY);
      };
      const down = (event) => {
        if (event.button !== 0 || pausedRef.current) return;
        api.dragStart(event.clientX, event.clientY);
        node.dataset.dragging = "true";
      };
      const up = () => { api.dragEnd(); delete node.dataset.dragging; };
      const lost = (event) => { event.preventDefault(); end(); };
      const size = new ResizeObserver(() => api.resize(node.clientWidth, node.clientHeight));
      const screen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });

      function end() {
        if (!stop) return;
        stop = null;
        size.disconnect();
        screen.disconnect();
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        node.removeEventListener("pointerdown", down);
        node.removeEventListener("webglcontextlost", lost);
        document.removeEventListener("visibilitychange", sync);
        scene.current = null;
        api.dispose();
        if (!cancelled) setReady(false);
      }
      stop = end;

      size.observe(node);
      screen.observe(node);
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
      node.addEventListener("pointerdown", down);
      node.addEventListener("webglcontextlost", lost);
      document.addEventListener("visibilitychange", sync);
      scene.current = { pause: api.pause, sync };
      api.resize(node.clientWidth, node.clientHeight);
      sync();
      setReady(true);
    }

    function schedule() {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 2500 });
      else timer = window.setTimeout(start, 600);
    }
    const change = () => (media.matches ? start() : stop?.());

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    media.addEventListener("change", change);

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      window.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
      media.removeEventListener("change", change);
      stop?.();
    };
  }, [variant]);

  return <canvas ref={canvas} className={styles.canvas} data-ready={ready} />;
}
