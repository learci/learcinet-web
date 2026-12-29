"use client";

import { useEffect, useRef, useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Hero3D from "@/components/hero3d/Hero3D";
import PageFx from "@/components/fx/PageFx";
import ReactiveText from "@/components/fx/ReactiveText";
import fx from "@/components/fx/fx.module.css";
import { siteData } from "@/data/siteData";
import styles from "./page.module.css";

// Pieza 3D de la portada: "logo" o "nudo".
const HERO_VARIANT = "logo";
// Imagen que se ve mientras carga, en celular y si el equipo no puede con el 3D.
const HERO_IMAGES = { logo: "/images/learcinet-logo-3d.webp", nudo: "/images/learcinet-orbit.webp" };

function Arrow({ diagonal = true }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ServiceIcon({ index }) {
  const paths = [
    "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01M8 12l-2 2 2 2m8-4 2 2-2 2",
    "M4 7h16l-1 14H5L4 7Zm4 0V5a4 4 0 0 1 8 0v2",
    "M4 3v17h17M8 15v-4m5 4V7m5 8V4",
    "m13 2-9 12h7l-1 8 10-13h-7l1-7Z",
    "M15 15l6 6M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    "M4 4h16v12H4zM8 21h8m-4-5v5M8 8h8m-8 4h5",
    "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 16h2",
  ];
  return <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true" data-fx-draw><path pathLength="1" d={paths[index]} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function SectionHeading({ number, label, title, description }) {
  return <div className={styles.sectionHeading} data-enter>
    <div><p className={styles.eyebrow}><span>{number} /</span> {label}</p><h2>{title}</h2></div>
    {description && <p className={styles.sectionDescription}>{description}</p>}
  </div>;
}

export default function Home() {
  const root = useRef(null);
  const artwork = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer;
    const animations = new Set();
    const configure = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (paused || preference.matches || !window.IntersectionObserver) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (typeof entry.target.animate === "function") {
            const animation = entry.target.animate([
              { opacity: 0.3, transform: "translateY(22px)" },
              { opacity: 1, transform: "translateY(0)" },
            ], { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" });
            animations.add(animation);
            animation.onfinish = () => animations.delete(animation);
          }
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08 });
      root.current?.querySelectorAll("[data-enter]").forEach((element) => observer.observe(element));
    };
    configure();
    preference.addEventListener("change", configure);
    return () => { observer?.disconnect(); animations.forEach((animation) => animation.cancel()); preference.removeEventListener("change", configure); };
  }, [paused]);

  function moveArtwork(event) {
    if (paused || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    artwork.current?.style.setProperty("--tilt-x", `${-y * 7}deg`);
    artwork.current?.style.setProperty("--tilt-y", `${x * 7}deg`);
  }

  function resetArtwork() {
    artwork.current?.style.setProperty("--tilt-x", "0deg");
    artwork.current?.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div ref={root} className={`${styles.shell} ${fx.root} ${paused ? styles.paused : ""}`} data-fx={paused ? "off" : "on"}>
      <PageFx paused={paused} />
      <a className={styles.skipLink} href="#contenido">Saltar al contenido</a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        <section className={`${styles.container} ${styles.hero}`} id="inicio" aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.labelLine} /> Estudio digital · Ciudad de México</p>
            <h1 id="hero-title"><ReactiveText text="Tu siguiente" enter="load" /><br /><ReactiveText text="gran paso." enter="load" delay={220} /><br /><span><ReactiveText text="En digital." enter="load" delay={420} gradient /></span></h1>
            <p className={styles.heroDescription}>Páginas web, apps, correo empresarial y automatización para llevar tu negocio más lejos. Convertimos tus ideas en herramientas que trabajan contigo.</p>
            <div className={styles.actions}>
              <a data-fx-magnet className={styles.primaryButton} href="/contact">Hablemos de tu proyecto <Arrow /></a>
              <a className={styles.secondaryLink} href="#proyectos">Explorar proyectos <Arrow diagonal={false} /></a>
              <a className={styles.secondaryLink} href="/workspace">Conocer Smart Mail <Arrow /></a>
            </div>
            <div className={styles.heroNote}><span>Diseñamos con intención.</span><span>Construimos para crecer.</span></div>
          </div>
          <div className={styles.heroVisual} onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>
            <div className={styles.visualGrid} aria-hidden="true" />
            <div ref={artwork} className={`${styles.artwork} ${HERO_VARIANT === "logo" ? styles.artworkLogo : ""}`} aria-hidden="true">
              <img className={`${styles.heroImage} ${HERO_VARIANT === "logo" ? styles.heroLogo : ""}`} src={HERO_IMAGES[HERO_VARIANT]} alt="" width="1024" height="1024" fetchPriority="high" decoding="async" />
              <Hero3D variant={HERO_VARIANT} paused={paused} />
            </div>
            <div className={styles.orbitLabel}><span>IDEAS CONECTADAS.</span><strong>Posibilidades<br />en expansión.</strong></div>
            <div className={styles.visualFoot}><span>DISEÑO × TECNOLOGÍA</span><button type="button" aria-pressed={paused} onClick={() => { resetArtwork(); setPaused((value) => !value); }}>{paused ? "Activar efectos" : "Pausar efectos"}<span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span></button></div>
          </div>
          <div className={styles.disciplines} aria-label="Especialidades"><span>DISEÑO WEB</span><i aria-hidden="true">✳</i><span>AUTOMATIZACIÓN</span><i aria-hidden="true">✳</i><span>ANALÍTICA</span><i aria-hidden="true">✳</i><span>APLICACIONES</span></div>
        </section>

        <section className={`${styles.container} ${styles.section}`} id="servicios" aria-labelledby="services-title">
          <SectionHeading number="01" label="Lo que hacemos" title={<span id="services-title"><ReactiveText text="Menos límites." /><br /><em><ReactiveText text="Más posibilidades." delay={180} /></em></span>} description="Un sitio que presenta tu negocio. Un proceso que ahorra tiempo. Datos que aclaran el siguiente paso. Encuentra la solución que necesitas." />
          <div className={styles.servicesGrid}>
            {siteData.services.map((service, index) => <article className={styles.serviceCard} key={service.title} data-enter data-fx-card>
              <div className={styles.cardTop}><ServiceIcon index={index} /><span>0{index + 1}</span></div>
              <h3>{service.title}</h3><p>{service.description}</p>
              <a href="/services" aria-label={`Conocer más sobre ${service.title}`}>Conocer más <Arrow /></a>
            </article>)}
          </div>
        </section>

        <section className={styles.projectsBand} id="proyectos" aria-labelledby="projects-title">
          <div className={`${styles.container} ${styles.section}`}>
            <SectionHeading number="02" label="Trabajo seleccionado" title={<span id="projects-title"><ReactiveText text="Ideas que ya" /><br /><em><ReactiveText text="tomaron forma." delay={180} /></em></span>} description="Diseño, datos y automatización aplicados a necesidades reales. Conoce algunas de las soluciones de LearciNet." />
            <div className={styles.projectList}>
              {siteData.projects.map((project, index) => <a className={styles.projectRow} key={project.title} data-enter data-fx-row data-fx-glow
                {...(project.href
                  ? { href: project.href, target: "_blank", rel: "noreferrer", "aria-label": `Ver ${project.title} en Google Play` }
                  : { href: "/contact", "aria-label": `Consultar sobre ${project.title}` })}>
                <span className={styles.projectIndex}>0{index + 1}</span>
                <span className={`${styles.projectMonogram} ${styles[`projectTone${index}`]}`} aria-hidden="true">{project.short}</span>
                <div className={styles.projectName}><span>{project.category}</span><h3><ReactiveText text={project.title} radius={90} /></h3></div>
                <span className={styles.projectType}>{project.type}<small>{project.year}</small></span>
                <span className={styles.projectArrow}><Arrow /></span>
              </a>)}
            </div>
          </div>
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.process}`} id="proceso" aria-labelledby="process-title">
          <div data-enter><p className={styles.eyebrow}><span>03 /</span> Cómo trabajamos</p><h2 id="process-title"><ReactiveText text="De la primera idea" /><br /><ReactiveText text="al" delay={200} /> <em><ReactiveText text="siguiente nivel." delay={260} /></em></h2><p className={styles.sectionDescription}>Avanzamos contigo, con etapas claras y entregables que puedes revisar en cada paso.</p><a className={styles.secondaryLink} href="/contact">Cuéntanos tu idea <Arrow /></a></div>
          <ol className={styles.steps} data-fx-line>{siteData.process.map((step, index) => <li key={step.title} data-enter><span className={styles.stepNumber}>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol>
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.pricing}`} id="planes" aria-labelledby="plans-title">
          <SectionHeading number="04" label="Planes flexibles" title={<span id="plans-title"><ReactiveText text="Empieza a tu ritmo." /><br /><em><ReactiveText text="Crece a tu medida." delay={180} /></em></span>} description="Elige un punto de partida. Definimos el alcance contigo después de conocer los objetivos de tu proyecto." />
          {siteData.webPromo.active && <div className={styles.webPromo} data-enter>
            <p>{siteData.webPromo.text}</p>
            <p className={styles.webPromoTerms}>{siteData.webPromo.terms}</p>
          </div>}
          <div className={styles.priceGrid}>{siteData.plans.map((plan, index) => <article key={plan.name} className={`${styles.priceCard} ${index === 1 ? styles.featured : ""}`} data-enter data-fx-card>
            <div className={styles.planTop}><p>{plan.name}</p>{index === 1 && <span>Más solicitado</span>}</div>
            <h3>{plan.price}</h3>{plan.priceNote && <p className={styles.priceNote}>{plan.priceNote}</p>}<p className={styles.planDescription}>{plan.description}</p>
            <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
            <a data-fx-magnet className={index === 1 ? styles.primaryButton : styles.outlineButton} href="/contact">Solicitar propuesta <Arrow /></a>
          </article>)}</div>
          <div className={styles.workspaceStrip} data-enter>
            <p className={styles.workspaceStripLead}>¿Solo necesitas enviar campañas?</p>
            <ul className={styles.workspacePrices}>
              {[siteData.workspacePlans.smartMail, siteData.workspacePlans.enterprise].map((plan) => <li key={plan.name}>
                <span>{plan.name}</span><strong>{plan.price}</strong><small>{plan.period}</small>
              </li>)}
            </ul>
            <a className={styles.secondaryLink} href="/workspace#sistemas">Comparar <Arrow /></a>
          </div>
        </section>

        <section className={`${styles.container} ${styles.contact}`} id="contacto" aria-labelledby="contact-title" data-enter data-fx-glow>
          <div className={styles.contactGlow} aria-hidden="true" />
          <p className={styles.eyebrow}>El siguiente paso es tuyo</p>
          <h2 id="contact-title"><ReactiveText text="Hagamos que" radius={190} /><br /><span><ReactiveText text="suceda." delay={220} radius={190} /></span></h2>
          <p>Cuéntanos qué quieres construir.<br />Démosle forma, juntos.</p>
          <div className={styles.actions}><a data-fx-magnet className={styles.primaryButton} href={siteData.contact.whatsapp} target="_blank" rel="noreferrer">Escribir por WhatsApp <Arrow /></a><a className={styles.secondaryLink} href={`mailto:${siteData.contact.email}`}>{siteData.contact.email}</a></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
