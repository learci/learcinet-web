"use client";

import { useEffect, useRef } from "react";

// Red de datos animada que reacciona al cursor. Se detiene sola cuando no
// está en pantalla, cuando la pestaña está oculta o al pausar los efectos.
export default function NetworkCanvas({ still, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!context) return undefined;

    const colors = ["47,208,255", "59,139,255", "155,123,255"];
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let points = [];
    let frame = 0;
    let visible = true;

    function draw() {
      context.clearRect(0, 0, width, height);
      const reach = 135;
      for (let i = 0; i < points.length; i += 1) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < reach) {
            context.strokeStyle = `rgba(${a.color},${(1 - distance / reach) * 0.28})`;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
        const near = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (near < 190) {
          context.strokeStyle = `rgba(121,233,255,${(1 - near / 190) * 0.6})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
        context.fillStyle = `rgba(${a.color},.8)`;
        context.beginPath();
        context.arc(a.x, a.y, a.size, 0, Math.PI * 2);
        context.fill();
      }
    }

    function tick() {
      frame = 0;
      points.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });
      draw();
      start();
    }

    function start() {
      if (!frame && !still && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function resize() {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const total = Math.min(85, Math.round((width * height) / 13000));
      points = Array.from({ length: total }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: 1 + Math.random() * 1.6,
        color: colors[i % colors.length],
      }));
      draw();
    }

    function move(event) {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    }

    const visibility = () => (document.hidden ? stop() : start());
    const screen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const size = new ResizeObserver(resize);
    size.observe(canvas);
    screen.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", visibility);

    return () => {
      stop();
      size.disconnect();
      screen.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [still]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
