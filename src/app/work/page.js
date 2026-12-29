import Link from "next/link";
import LoopVideo from "../components/LoopVideo";
import { projects } from "../data/projects";
import styles from "./index.module.css";

export const metadata = {
  title: "Work / José Mario Hernández",
  description:
    "Case studies for Alisio, Música brasileira, MOSIR and SkyAbove: what the problem was, what I decided, what broke and what I would change.",
  alternates: { canonical: "/work" },
};

export default function WorkIndex() {
  const studies = projects.filter((project) => project.caseStudy);

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>
        José Mario Hernández
      </Link>

      <h1 className={styles.title}>Work</h1>
      <p className={styles.intro}>
        Four projects, written up properly. What the problem was, what I
        decided and why, what broke, and what I would do differently.
      </p>

      <ul className={styles.list}>
        {studies.map((project) => (
          <li key={project.slug}>
            <Link href={`/work/${project.slug}`} className={styles.card}>
              <div className={styles.clip}>
                <LoopVideo
                  poster={`/videos/${project.slug}-poster.webp`}
                  sources={[{ src: `/videos/${project.slug}.mp4`, type: "video/mp4" }]}
                />
              </div>
              <div>
                <h2 className={styles.cardTitle}>{project.title}</h2>
                <p className={styles.cardIntro}>{project.summary}</p>
                <span className={styles.cardCta}>Read the case study</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
