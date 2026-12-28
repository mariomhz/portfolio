import Link from "next/link";
import { notFound } from "next/navigation";
import LoopVideo from "../../components/LoopVideo";
import ReadingProgress from "../../components/ReadingProgress";
import { projects, getProject } from "../../data/projects";
import styles from "./caseStudy.module.css";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  const title = `${project.title} / Case study`;
  return {
    title,
    description: project.caseStudy.intro,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.caseStudy.intro,
      type: "article",
      url: `/work/${project.slug}`,
      images: [{ url: `/og/${project.slug}.jpg`, width: 1200, height: 630 }],
    },
  };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const { caseStudy } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <ReadingProgress />
      <div className={styles.page}>
        <nav className={styles.top} aria-label="Site">
          <Link href="/">José Mario Hernández</Link>
          <Link href="/work">All work</Link>
        </nav>

        <header>
          <h1 className={styles.title}>{project.title}</h1>
          <div className={styles.clip}>
            <LoopVideo
              eager
              poster={`/videos/${project.slug}-poster.webp`}
              sources={[{ src: `/videos/${project.slug}.mp4`, type: "video/mp4" }]}
            />
          </div>

          <div className={styles.summary}>
            <p className={styles.intro}>{caseStudy.intro}</p>
            <div>
              <dl className={styles.facts}>
                <dt>Role</dt>
                <dd>{project.role}</dd>
                <dt>Year</dt>
                <dd>{project.year}</dd>
                <dt>Stack</dt>
                <dd>{project.tags.join(", ")}</dd>
              </dl>
              <div className={styles.links}>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  Visit the site
                </a>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    {project.backend ? "Frontend code" : "Source code"}
                  </a>
                )}
                {project.backend && (
                  <a href={project.backend} target="_blank" rel="noopener noreferrer">
                    Backend code
                  </a>
                )}
              </div>
            </div>
          </div>
        </header>

        <main>
          {caseStudy.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2>{section.heading}</h2>

              <div className={styles.text}>
                {section.body?.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}

                {section.decisions && (
                  <ul className={styles.decisions}>
                    {section.decisions.map((decision) => (
                      <li key={decision.title}>
                        <h3>{decision.title}</h3>
                        <p>{decision.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </main>

        <Link
          href={`/work/${next.slug}`}
          className={styles.next}
          style={{ backgroundImage: `url(${next.image})` }}
        >
          <span>Next project</span>
          <span className={styles.nextTitle}>{next.title}</span>
        </Link>
      </div>
    </>
  );
}
