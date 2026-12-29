import styles from "./Hero.module.css";

export default function Hero({ onNavigate }) {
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
    <header id="hero" className={styles.hero}>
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
