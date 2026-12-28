"use client";

import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LoopVideo from "./LoopVideo";
import { projects } from "../data/projects";
import styles from "./Projects.module.css";

gsap.registerPlugin(ScrollTrigger);

/** One project per screen. Sideways on large screens, stacked everywhere else. */
export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const media = gsap.matchMedia();

    // Same condition as the sideways layout in Projects.module.css.
    media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => track.scrollWidth - document.documentElement.clientWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          anticipatePin: 1,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => media.revert();
  }, []);

  // Tabbing to a project that is off to the side scrolls the page to it.
  const revealFocused = (event) => {
    const panel = event.target.closest("article");
    const trigger = ScrollTrigger.getAll().find((t) => t.trigger === sectionRef.current);
    if (!panel || !trigger || !event.target.matches(":focus-visible")) return;
    window.scrollTo({ top: Math.min(trigger.start + panel.offsetLeft, trigger.end) });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
      onFocus={revealFocused}
    >
      <h2 id="projects-heading" className="sr-only">
        Selected projects
      </h2>

      <div ref={trackRef} className={styles.track}>
        {projects.map((project, index) => (
          <Fragment key={project.slug}>
            {index > 0 && (
              <div
                className={styles.divider}
                style={{ backgroundImage: `url(${project.image})` }}
                aria-hidden="true"
              />
            )}
            <article className={styles.project}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.media}
                tabIndex={-1}
                aria-hidden="true"
              >
                <LoopVideo
                  className={styles.clip}
                  poster={`/videos/${project.slug}-poster.webp`}
                  sources={[{ src: `/videos/${project.slug}.mp4`, type: "video/mp4" }]}
                />
              </a>

              <div className={styles.info}>
                <h3 className={styles.title}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <div className={styles.text}>
                  <p className={styles.summary}>{project.summary}</p>
                  <p className={styles.tags}>{project.tags.join(" / ")}</p>
                </div>
                <div className={styles.links}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    Visit<span className="sr-only"> {project.title}</span>
                  </a>
                  <Link href={"/work/" + project.slug}>
                    Case study<span className="sr-only"> for {project.title}</span>
                  </Link>
                </div>
              </div>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
