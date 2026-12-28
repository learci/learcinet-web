"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import NetworkCanvas from "./NetworkCanvas";
import styles from "./cv.module.css";

const PDF_URL = "/cv/edder-mora/pdf";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}

function Counter({ prefix, value, suffix, still }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (still || !ref.current) {
      setShown(value);
      return undefined;
    }
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / 1300);
        setShown(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value, still]);

  return (
    <strong ref={ref}>
      <span aria-hidden="true">{prefix === "-" ? "−" : prefix}{shown}{suffix}</span>
      <span className={styles.srOnly}>{prefix}{value}{suffix}</span>
    </strong>
  );
}

function RoleRotator({ roles, still }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (still) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800);
    return () => clearInterval(timer);
  }, [roles.length, still]);
  return (
    <span className={styles.rotator} aria-hidden="true">
      <span key={index}>{roles[index]}</span>
    </span>
  );
}

export default function CvView({ cv }) {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const still = reduced || paused;
  const root = useRef(null);
  const [skill, setSkill] = useState(null);
  const [open, setOpen] = useState(() => new Set([0]));

  // Cuántas veces aparece cada habilidad en proyectos y logros.
  const uses = useMemo(() => {
    const count = {};
    const add = (ids) => ids.forEach((id) => { count[id] = (count[id] || 0) + 1; });
    cv.projects.forEach((p) => add(p.skills));
    cv.experience.forEach((job) => job.achievements.forEach((a) => add(a.skills)));
    return count;
  }, [cv]);

  const skillName = useMemo(
    () => cv.skillGroups.flatMap((g) => g.skills).find((s) => s.id === skill)?.name,
    [cv, skill],
  );

  // Aparición al bajar. Sin JavaScript todo el contenido queda visible.
  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return undefined;
    const items = [...node.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.dataset.reveal = "in";
          observer.unobserve(entry.target);
        }
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((item) => {
      if (item.getBoundingClientRect().top > window.innerHeight) {
        item.dataset.reveal = "wait";
        observer.observe(item);
      }
    });
    return () => {
      observer.disconnect();
      items.forEach((item) => { item.dataset.reveal = "in"; });
    };
  }, [reduced]);

  // Avance de lectura y línea luminosa de la trayectoria.
  useEffect(() => {
    const node = root.current;
    if (!node) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      node.style.setProperty("--read", max > 0 ? Math.min(1, window.scrollY / max) : 0);
      const line = node.querySelector("[data-timeline]");
      if (line) {
        const box = line.getBoundingClientRect();
        const done = (window.innerHeight * 0.6 - box.top) / box.height;
        node.style.setProperty("--line", Math.max(0, Math.min(1, done)));
      }
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, [open]);

  function tilt(event) {
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
    if (still || event.pointerType !== "mouse") return;
    card.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }

  function chooseSkill(id) {
    if (skill === id) {
      setSkill(null);
      return;
    }
    setSkill(id);
    const matches = cv.experience
      .map((job, i) => (job.achievements.some((a) => a.skills.includes(id)) ? i : -1))
      .filter((i) => i >= 0);
    setOpen(new Set(matches));
  }

  function toggleJob(index) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  const allOpen = open.size === cv.experience.length;
  const dim = (ids) => (skill && !ids.includes(skill) ? styles.dim : "");
  const lit = (ids) => (skill && ids.includes(skill) ? styles.lit : "");

  return (
    <div ref={root} className={`${styles.shell} ${still ? styles.still : ""}`}>
      <a className={styles.skipLink} href="#contenido">Saltar al contenido</a>
      <div className={styles.progress} aria-hidden="true" />

      <header className={styles.bar}>
        <a href="/" className={styles.brand} aria-label="LearciNet, ir al sitio">
          <BrandLogo id="cv-logo" />
        </a>
        <nav aria-label="Secciones del CV">
          <a href="#habilidades">Habilidades</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#formacion">Formación</a>
        </nav>
        <a className={styles.barButton} href={PDF_URL} download>
          <DownloadIcon /> <span>Descargar PDF</span>
        </a>
      </header>

      <main id="contenido" tabIndex={-1}>
        <section className={styles.hero}>
          <NetworkCanvas still={still} className={styles.network} />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Currículum · {cv.location}</p>
            <h1>
              <span>{cv.firstName}</span>{" "}
              <span className={styles.gradient}>{cv.lastName}</span>
            </h1>
            <p className={styles.headline}>{cv.headline}</p>
            <RoleRotator roles={cv.roles} still={still} />
            <div className={styles.actions}>
              <a className={styles.primary} href={PDF_URL} download>
                <DownloadIcon /> Descargar CV en PDF
              </a>
              <a className={styles.secondary} href={cv.contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a className={styles.secondary} href={`mailto:${cv.contact.email}`}>Correo</a>
              {cv.contact.linkedin ? (
                <a className={styles.secondary} href={cv.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              ) : null}
            </div>
          </div>

          {cv.photo ? (
            <div className={styles.portrait}>
              <div className={styles.glow} aria-hidden="true" />
              <svg className={styles.orbits} viewBox="0 0 400 400" aria-hidden="true">
                <defs>
                  <linearGradient id="cv-orbit" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#2fd0ff" />
                    <stop offset=".5" stopColor="#3b8bff" />
                    <stop offset="1" stopColor="#9b7bff" />
                  </linearGradient>
                </defs>
                <g className={styles.orbitA}>
                  <circle cx="200" cy="200" r="162" pathLength="100" strokeDasharray="62 38" />
                  <circle className={styles.node} cx="362" cy="200" r="9" />
                  <circle className={styles.node} cx="150" cy="354" r="6" />
                </g>
                <g className={styles.orbitB}>
                  <circle cx="200" cy="200" r="188" pathLength="100" strokeDasharray="28 12 40 20" />
                  <circle className={styles.node} cx="12" cy="200" r="6" />
                </g>
              </svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cv.photo} alt={`Retrato de ${cv.name}`} width="480" height="480" />
            </div>
          ) : null}
          {reduced ? null : (
            <button type="button" className={`${styles.textButton} ${styles.pause}`} onClick={() => setPaused(!paused)}>
              {paused ? "Activar efectos" : "Pausar efectos"}
            </button>
          )}
        </section>

        <section className={styles.metrics} aria-label="Resultados">
          {cv.metrics.map((metric) => (
            <div key={metric.label}>
              <Counter {...metric} still={still} />
              <span>{metric.label}</span>
            </div>
          ))}
        </section>

        <section className={styles.profile} data-reveal="in">
          <h2>Perfil</h2>
          <p>{cv.profile}</p>
        </section>

        <section id="habilidades" className={styles.section}>
          <div className={styles.heading} data-reveal="in">
            <h2>Habilidades</h2>
            <p>Elige una habilidad y verás en qué proyectos y puestos la apliqué.</p>
          </div>
          <div className={styles.skills}>
            {cv.skillGroups.map((group) => (
              <div key={group.title} className={styles.skillGroup} data-reveal="in">
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((item) => (
                    <li key={item.id}>
                      {uses[item.id] ? (
                        <button
                          type="button"
                          className={styles.chip}
                          aria-pressed={skill === item.id}
                          onClick={() => chooseSkill(item.id)}
                        >
                          {item.name}
                          {item.isNew ? <em>Reciente</em> : null}
                          <small aria-label={`${uses[item.id]} aplicaciones`}>{uses[item.id]}</small>
                        </button>
                      ) : (
                        <span className={styles.chipStatic}>
                          {item.name}
                          {item.isNew ? <em>Reciente</em> : null}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={styles.tools}><strong>Herramientas:</strong> {cv.tools}</p>
        </section>

        <section id="proyectos" className={styles.section}>
          <div className={styles.heading} data-reveal="in">
            <h2>Productos propios</h2>
            <p>Ideas que llevé hasta producción y que hoy se pueden usar.</p>
          </div>
          <div className={styles.projects}>
            {cv.projects.map((project) => (
              <div key={project.name} data-reveal="in">
                <a
                  className={`${styles.project} ${dim(project.skills)} ${lit(project.skills)}`}
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerMove={tilt}
                  onPointerLeave={resetTilt}
                >
                  <span className={styles.kind}>{project.kind}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className={styles.tags}>
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </span>
                  <span className={styles.go}>{project.linkLabel} <span aria-hidden="true">↗</span></span>
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="experiencia" className={styles.section}>
          <div className={styles.heading} data-reveal="in">
            <h2>Experiencia</h2>
            <button
              type="button"
              className={styles.textButton}
              onClick={() => setOpen(allOpen ? new Set() : new Set(cv.experience.map((_, i) => i)))}
            >
              {allOpen ? "Cerrar todos los puestos" : "Abrir todos los puestos"}
            </button>
          </div>
          <ol className={styles.timeline} data-timeline>
            {cv.experience.map((job, index) => {
              const isOpen = open.has(index);
              const ids = job.achievements.flatMap((a) => a.skills);
              const summary = (
                <>
                  <span className={styles.period}>{job.period}</span>
                  <span className={styles.role}>{job.role}</span>
                  <span className={styles.company}><b>{job.company}</b>{job.detail ? ` · ${job.detail}` : ""}</span>
                </>
              );
              if (!job.achievements.length) {
                return (
                  <li key={`${job.role}-${job.period}`} className={dim(ids)} data-reveal="in">
                    <h3><span className={styles.jobStatic}>{summary}</span></h3>
                  </li>
                );
              }
              return (
                <li key={`${job.role}-${job.period}`} className={dim(ids)} data-reveal="in">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`puesto-${index}`}
                      onClick={() => toggleJob(index)}
                    >
                      {summary}
                      <span className={styles.plus} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`puesto-${index}`} className={styles.panel} data-open={isOpen} inert={!isOpen}>
                    <ul>
                      {job.achievements.map((item) => (
                        <li key={item.title} className={`${dim(item.skills)} ${lit(item.skills)}`}>
                          <strong>{item.title}</strong>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="formacion" className={styles.section}>
          <div className={styles.heading} data-reveal="in">
            <h2>Formación</h2>
            <p>{cv.languages}</p>
          </div>
          <div className={styles.learning}>
            {[["Estudios", cv.education], ["Cursos y certificaciones", cv.courses]].map(([title, list]) => (
              <div key={title} data-reveal="in">
                <h3>{title}</h3>
                <ul>
                  {list.map((item) => (
                    <li key={item.title}>
                      <time>{item.year}</time>
                      <span><strong>{item.title}</strong>{item.place}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.closing} data-reveal="in">
          <h2>¿Platicamos?</h2>
          <p>
            <a href={`tel:${cv.contact.phoneLink}`}>{cv.contact.phone}</a>
            <a href={`mailto:${cv.contact.email}`}>{cv.contact.email}</a>
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={PDF_URL} download><DownloadIcon /> Descargar CV en PDF</a>
            <a className={styles.secondary} href={cv.contact.whatsapp} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>Actualizado: {cv.updated}</span>
      </footer>

      <div className={styles.filter} role="status" data-show={Boolean(skill)}>
        {skill ? (
          <>
            <span><b>{skillName}</b> · {uses[skill]} {uses[skill] === 1 ? "aplicación" : "aplicaciones"}</span>
            <a href={cv.projects.some((p) => p.skills.includes(skill)) ? "#proyectos" : "#experiencia"}>Ver dónde</a>
            <button type="button" onClick={() => setSkill(null)} aria-label="Quitar filtro">✕</button>
          </>
        ) : null}
      </div>
    </div>
  );
}
