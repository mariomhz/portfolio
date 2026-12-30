"use client"

import { useEffect, useRef } from "react";
import ParallaxImage from "./components/ParallaxImage";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Languages from "./components/Languages";
import { LenisProvider } from "./context/LenisContext";
import styles from "./home.module.css";

const skills = [
  { title: "Languages", items: ["Java", "TypeScript", "JavaScript", "C#", "SQL", "HTML & CSS"] },
  { title: "Backend", items: ["Spring Boot", ".NET", "Node.js", "REST APIs & JWT", "PostgreSQL & MySQL", "LLM APIs"] },
  { title: "Interfaces", items: ["React", "Next.js", "Tailwind CSS", "Accessibility", "Performance & SEO", "Figma"] },
  { title: "Motion & systems", items: ["Three.js & WebGL", "GSAP", "Linux", "Docker", "Git & CI/CD"] },
];

const isTouchDevice = () => {
  try {
    return (
      typeof window !== "undefined" &&
      ("ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0)
    );
  } catch {
    return false;
  }
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Home() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || isTouchDevice()) return;

    const reduced = prefersReducedMotion();
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    let hovering = false;
    let rafId = null;

    const onPointerMove = (e) => {
      if (cursor.style.opacity !== "1") {
        current.x = e.clientX;
        current.y = e.clientY;
        cursor.style.opacity = "1";
      }

      target.x = e.clientX;
      target.y = e.clientY;

      const overClickable =
        e.target instanceof Element &&
        e.target.closest("a, button, [role='button']") !== null;

      if (overClickable !== hovering) {
        hovering = overClickable;
        cursor.style.width = hovering ? "60px" : "40px";
        cursor.style.height = hovering ? "60px" : "40px";
      }
    };

    const render = () => {
      const ease = reduced ? 1 : 0.1;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      cursor.style.transform =
        "translate3d(" + current.x + "px," + current.y + "px,0) translate(-50%,-50%)";
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToId = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  };

  return (
    <LenisProvider>
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>

      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />

      <div className="app">
        <Hero onNavigate={scrollToId} />

        <main>
          <Projects />
          <Languages />

          <section id="about" className={styles.about} aria-labelledby="about-heading">
            <h2 id="about-heading" className="sr-only">
              Profile
            </h2>
            <p className={styles.statement}>
              I believe technology is the tool I was given to create.
            </p>
            <p className={styles.statement}>
              I want to make websites more useful, more beautiful and more fun, and I want to
              make them with people, not for people.
            </p>

            <div className={styles.skills}>
              {skills.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className={styles.degree}>
              Técnico Superior en Desarrollo de Aplicaciones Web (DAW), 2026
            </p>
          </section>

          <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
            <div className={styles.background}>
              <ParallaxImage src="/portraits/gradient2.avif" alt="" width={1300} height={975} />
            </div>

            <div className={styles.copy}>
              <h2 id="contact-heading">Let’s make something.</h2>
              <p>
                I’m a web developer at IASS, the public body that looks after older people, people
                with care needs and families across Tenerife.
              </p>
              <p>
                I’m not looking for a new role, but if you want to talk about an idea,
                accessibility or languages, I’d love to hear from you.
              </p>
              <a className={styles.email} href="mailto:mariohrdezdeveloper@gmail.com">
                mariohrdezdeveloper@gmail.com
              </a>
            </div>

            <footer className={styles.end}>
              <nav aria-label="Elsewhere">
                <a href="/mario-hernandez-cv.pdf" download="Mario Hernandez CV.pdf">
                  Download CV
                </a>
                <a href="https://www.linkedin.com/in/mariohrdezc/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href="https://github.com/mariomhz" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href="https://instagram.com/mariocoding" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </nav>
              <p>Designed and built by Mario Hernández</p>
              <button type="button" className={styles.top} onClick={() => scrollToId("hero")}>
                Back to top <span aria-hidden="true">↑</span>
              </button>
            </footer>
          </section>
        </main>
      </div>
    </LenisProvider>
  );
}
