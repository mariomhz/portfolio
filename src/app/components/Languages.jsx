"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Languages.module.css";

// Each language under its own name. ASL has no written form.
const languages = [
  { lang: "pt", own: "Português", name: "Portuguese", level: "Native" },
  { lang: "es", own: "Español", name: "Spanish", level: "Native" },
  { lang: "en", own: "English", name: "English", level: "C2" },
  { lang: "it", own: "Italiano", name: "Italian", level: "C2" },
  { lang: "ca", own: "Català", name: "Catalan", level: "C1" },
  { lang: "fr", own: "Français", name: "French", level: "B2" },
  { lang: "en", own: "ASL", name: "American Sign Language", level: "B2" },
  { lang: "no", own: "Norsk", name: "Norwegian", level: "A2" },
];

/** The language nearest the middle of the screen is the one in black. */
export default function Languages() {
  const listRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rows = [...listRef.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(rows.indexOf(entry.target));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} aria-labelledby="languages-heading">
      <h2 id="languages-heading" className={styles.heading}>
        I speak eight languages.
        <br />
        Happy to interview in any of them.
      </h2>

      <ul ref={listRef} className={styles.list}>
        {languages.map((language, index) => (
          <li key={language.name} className={index === active ? styles.active : undefined}>
            <span className={styles.own} lang={language.lang}>
              {language.own}
            </span>
            <span className={styles.detail}>
              {language.name}, {language.level}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
