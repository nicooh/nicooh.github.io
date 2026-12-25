import { ContactBadge } from "./components/contact-badge";
import { ProjectCard } from "./components/project-card";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>

      <header className={`page-margin ${styles.header}`} id="top">
        <a className={styles.brand} href="#top">NICOOH</a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className={`page-margin layout-grid ${styles.hero}`} aria-labelledby="hero-title">
          <h1 className={`type-display ${styles.heroTitle}`} id="hero-title">NICOOH</h1>
          <p className={styles.heroIntro}>Nicola Ciano<br />UX engineer and designer</p>
          <a className={`editorial-cta ${styles.heroCta}`} href="#work">
            Discover work <span aria-hidden="true">↓</span>
          </a>
          <ContactBadge />
        </section>

        <section className={`page-margin ${styles.section}`} id="work" aria-labelledby="work-title">
          <h2 className={`type-display ${styles.sectionTitle}`} id="work-title">Work</h2>
          <ul className="project-grid">
            <li>
              <ProjectCard
                title="Novus"
                category="Editorial design / Web design"
                year={2023}
                href="https://www.behance.net/gallery/176753825/Novus-Calendar-2023"
              />
            </li>
          </ul>
        </section>

        <section
          className={`page-margin layout-grid ${styles.section}`}
          id="about"
          aria-labelledby="about-title"
        >
          <h2 className={`type-display ${styles.aboutTitle}`} id="about-title">About me</h2>
          <p className={styles.bio}>
            My name is Nicola Ciano, but I go by <span>NICOOH</span>.
            I was born in the hills of Martina Franca and grew up in Matera.
          </p>
        </section>
      </main>

      <footer className={`page-margin ${styles.contact}`} id="contact" aria-labelledby="contact-title">
        <h2 className={styles.contactTitle} id="contact-title">Let’s connect</h2>
        <ul className={styles.contactLinks}>
          <li><a href="https://www.behance.net/nicolaciano">Behance <span aria-hidden="true">↗</span></a></li>
          <li><a href="https://github.com/nicooh">GitHub <span aria-hidden="true">↗</span></a></li>
        </ul>
        <div className={styles.footerMeta}>
          <span>NICOOH</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
