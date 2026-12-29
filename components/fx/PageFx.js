"use client";

import { useEffect, useRef, useState } from "react";
import Aurora from "./Aurora";
import { play, restoreSound, setSound } from "./sound";
import styles from "./fx.module.css";

// Efectos compartidos de la página. Se coloca dentro del contenedor con la
// clase fx.root. "paused" lo controla la página; si no se envía, aquí se
// muestra un botón propio para pausar. "select" recibe selectores por tipo:
// { card, plain, glow, row, magnet, line }, para no tocar el resto del código.
//  data-fx-card    tarjeta con inclinación 3D, luz y borde brillante
//  data-fx-glow    superficie con luz que sigue al cursor, sin inclinarse
//  data-fx-magnet  botón que se acerca al cursor
//  data-fx-line    lista cuya línea se dibuja al bajar
const NAMES = { card: "data-fx-card", plain: "data-fx-card", glow: "data-fx-glow", row: "data-fx-row", magnet: "data-fx-magnet", line: "data-fx-line" };

export default function PageFx({ paused: pausedByPage, select = null }) {
  const anchor = useRef(null);
  const [ownPaused, setOwnPaused] = useState(false);
  const controlled = pausedByPage !== undefined;
  const paused = controlled ? pausedByPage : ownPaused;
  const [sound, setSoundState] = useState(false);
  const rules = select ? JSON.stringify(select) : "";

  useEffect(() => { setSoundState(restoreSound()); }, []);

  useEffect(() => {
    const root = anchor.current?.closest(`.${styles.root}`);
    if (!root) return undefined;
    const kinds = Object.entries(rules ? JSON.parse(rules) : {});
    const tag = (kind, element) => {
      if (!element.hasAttribute(NAMES[kind])) element.setAttribute(NAMES[kind], kind === "plain" ? "plain" : "");
    };
    kinds.forEach(([kind, selector]) => root.querySelectorAll(selector).forEach((element) => tag(kind, element)));
    if (!controlled) root.dataset.fx = paused ? "off" : "on";
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => !paused && !media.matches;
    let active = null;
    let magnet = null;
    let hovered = null;

    function release(element) {
      if (!element) return;
      ["--rx", "--ry"].forEach((name) => element.style.setProperty(name, "0deg"));
      element.removeAttribute("data-fx-on");
    }
    function freeMagnet() {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    }
    function move(event) {
      if (event.pointerType !== "mouse") return;
      // Elementos que llegaron después, como al filtrar el catálogo.
      kinds.forEach(([kind, selector]) => {
        const found = event.target.closest?.(selector);
        if (found) tag(kind, found);
      });
      const card = event.target.closest?.("[data-fx-card], [data-fx-glow]");
      if (card !== active) {
        release(active);
        active = card;
        if (card) card.setAttribute("data-fx-on", "");
      }
      if (card && on()) {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        if (card.hasAttribute("data-fx-card")) {
          const strength = Math.min(9, 3400 / Math.max(box.width, box.height));
          card.style.setProperty("--rx", `${((0.5 - y) * strength).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${((x - 0.5) * strength).toFixed(2)}deg`);
        }
      }
      const button = event.target.closest?.("[data-fx-magnet]");
      if (button !== magnet) freeMagnet();
      if (button && on()) {
        magnet = button;
        const box = button.getBoundingClientRect();
        button.style.translate = `${((event.clientX - box.left - box.width / 2) * 0.16).toFixed(1)}px ${((event.clientY - box.top - box.height / 2) * 0.26).toFixed(1)}px`;
      }
      const item = event.target.closest?.("[data-fx-card], [data-fx-row], a, button, summary");
      if (item !== hovered) {
        hovered = item;
        if (item && on()) {
          const group = item.matches("[data-fx-card], [data-fx-row]") ? [...item.parentElement.children].indexOf(item) : -1;
          play(group >= 0 ? "card" : "link", Math.max(0, group));
        }
      }
    }
    function leave() {
      release(active);
      active = null;
      hovered = null;
      freeMagnet();
    }
    function click(event) {
      if (event.target.closest?.("a, button, summary") && !event.target.closest("[data-fx-sound]")) play("click");
    }

    let frame = 0;
    const lines = [...root.querySelectorAll("[data-fx-line]")];
    function progress() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--read", max > 0 ? (window.scrollY / max).toFixed(4) : 0);
      root.toggleAttribute("data-scrolled", window.scrollY > 260);
      lines.forEach((line) => {
        const limit = window.innerHeight * 0.68;
        [...line.children].forEach((item) => {
          const box = item.getBoundingClientRect();
          const done = Math.max(0, Math.min(1, (limit - box.top) / box.height));
          item.style.setProperty("--done", media.matches ? 1 : done.toFixed(3));
          item.toggleAttribute("data-reached", media.matches || box.top < limit);
        });
      });
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(progress); };

    progress();
    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    root.addEventListener("click", click);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      leave();
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("click", click);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [rules, paused, controlled]);

  return (
    <>
      <Aurora paused={paused} />
      <div className={styles.read} aria-hidden="true" />
      <div ref={anchor} className={styles.controls}>
      {controlled ? null : (
        <button type="button" className={styles.sound} data-fx-sound aria-pressed={paused} onClick={() => setOwnPaused(!paused)}>
          <span className={styles.pauseIcon} aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
          <span className={styles.label}>{paused ? "Activar efectos" : "Pausar efectos"}</span>
        </button>
      )}
      <button
        type="button"
        className={styles.sound}
        data-fx-sound
        aria-pressed={sound}
        onClick={() => { setSound(!sound); setSoundState(!sound); }}
      >
        <span className={styles.bars} aria-hidden="true"><i /><i /><i /><i /></span>
        <span className={styles.label}>{sound ? "Sonido activado" : "Activar sonido"}</span>
      </button>
      </div>
    </>
  );
}
