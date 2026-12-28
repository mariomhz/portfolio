"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LoopVideo from "./LoopVideo";
import styles from "./Hero.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onNavigate }) {
  const heroRef = useRef(null);
  const artRef = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(artRef.current, {
        yPercent: 12,
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => media.revert();
  }, []);

  const link = (id, label) => (
    <a
      href={"#" + id}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(id);
      }}
    >
      {label}
    </a>
  );

  return (
    <header ref={heroRef} id="hero" className={styles.hero}>
      <div ref={artRef} className={styles.art}>
        <LoopVideo
          eager
          poster="/videos/fuzzy-poster.webp"
          sources={[
            { src: "/videos/fuzzy-av1.mp4", type: "video/mp4; codecs=av01.0.05M.08" },
            { src: "/videos/fuzzy.mp4", type: "video/mp4" },
          ]}
        />
      </div>

      <div className={styles.top}>
        <p>Tenerife, Canary Islands</p>
        <nav aria-label="Primary">
          {link("projects", "Projects")}
          {link("about", "Profile")}
          {link("contact", "Contact")}
        </nav>
      </div>

      <div className={styles.bottom}>
        <h1 className={styles.name}>
          <span className={styles.line}>
            <span>José Mario</span>
          </span>{" "}
          <span className={styles.line}>
            <span>Hernández</span>
          </span>
        </h1>
        <p className={styles.role}>Full stack developer</p>
      </div>
    </header>
  );
}
