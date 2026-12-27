import HeaderLink from "./HeaderLink";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <header className={styles.header} aria-label="NICOOH">
        <HeaderLink hash="#top" className={styles.brand}>NICOOH</HeaderLink>
        <nav className={styles.menu} aria-label="Main navigation">
          <HeaderLink hash="#work">Projects</HeaderLink>
          <span role="link" aria-disabled="true">Digressions</span>
          <span role="link" aria-disabled="true">Passions</span>
          <HeaderLink hash="#about">About</HeaderLink>
          <HeaderLink hash="#contact">Contacts</HeaderLink>
        </nav>
        <nav className={styles.languages} aria-label="Language">
          <span aria-current="true" lang="en">EN</span>
          <span role="link" aria-disabled="true" aria-label="Italiano" lang="it">IT</span>
        </nav>
        <div className={styles.record} aria-hidden="true" />
      </header>
    </>
  );
}
