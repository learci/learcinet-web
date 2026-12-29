"use client";

import { useEffect, useRef } from "react";
import styles from "./fx.module.css";

// Texto cuyas letras se levantan y se iluminan cerca del cursor.
// La frase completa está una sola vez en la página, para lectores de pantalla y
// buscadores; las letras visibles las dibuja el CSS.
const STOPS = [[156, 241, 255], [88, 185, 255], [161, 153, 255]];

function blend(position) {
  const at = position * (STOPS.length - 1);
  const i = Math.min(STOPS.length - 2, Math.floor(at));
  return `rgb(${STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * (at - i))).join(" ")})`;
}

export default function ReactiveText({ text, gradient = false, enter = "scroll", delay = 0, radius = 130 }) {
  const root = useRef(null);
  const total = text.length;
  let index = -1;

  useEffect(() => {
    const node = root.current;
    const chars = [...node.querySelectorAll("[data-char]")];
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    let observer;
    if (enter === "scroll" && !media.matches && node.getBoundingClientRect().top > window.innerHeight * 0.95) {
      node.dataset.enter = "wait";
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.enter = "in";
        observer.disconnect();
      }, { rootMargin: "0px 0px -8% 0px" });
      observer.observe(node);
    }

    let centers = [];
    let frame = 0;
    let pointer = null;
    const power = chars.map(() => 0);

    function measure() {
      const box = node.getBoundingClientRect();
      // offsetLeft/offsetTop no cambian con el movimiento de cada letra.
      centers = chars.map((char) => [
        box.left + window.scrollX + char.offsetLeft + char.offsetWidth / 2,
        box.top + window.scrollY + char.offsetTop + char.offsetHeight / 2,
      ]);
    }
    function tick() {
      frame = 0;
      let moving = false;
      chars.forEach((char, i) => {
        let goal = 0;
        if (pointer) {
          const d = Math.hypot(centers[i][0] - pointer[0], (centers[i][1] - pointer[1]) * 1.25);
          goal = Math.max(0, 1 - d / radius);
          goal *= goal * (3 - 2 * goal);
        }
        const next = power[i] + (goal - power[i]) * 0.2;
        if (Math.abs(next - power[i]) > 0.002 || Math.abs(goal - next) > 0.004) moving = true;
        power[i] = Math.abs(next) < 0.004 ? 0 : next;
        char.style.setProperty("--p", power[i].toFixed(3));
      });
      if (moving) frame = requestAnimationFrame(tick);
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    const move = (event) => {
      if (event.pointerType !== "mouse" || media.matches || node.closest("[data-fx='off']")) { pointer = null; return; }
      if (!pointer) measure();
      pointer = [event.pageX, event.pageY];
      wake();
    };
    const leave = () => { pointer = null; wake(); };
    const area = node.closest("h1, h2, h3, a") || node;
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [text, enter, radius]);

  return (
    <b ref={root} className={styles.text} data-enter={enter === "load" ? "in" : undefined} style={{ "--delay": `${delay}ms` }}>
      <b className={styles.srOnly}>{text}</b>
      {text.split(" ").map((word, w) => (
        <i key={`${word}-${w}`} aria-hidden="true">
          {w > 0 ? " " : null}
          <i className={styles.word}>
            {[...word].map((char, c) => {
              index += 1;
              return (
                <i key={c} data-char={char} className={styles.char} style={{ "--i": index, ...(gradient ? { "--tone": blend(index / Math.max(1, total - 1)) } : null) }} />
              );
            })}
          </i>
        </i>
      ))}
    </b>
  );
}
