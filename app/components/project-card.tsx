import Image from "next/image";
import styles from "./project-card.module.css";

type ProjectCardProps = {
  title: string;
  category: string;
  year: number;
  href: string;
  cover?: {
    src: string;
    alt: string;
  };
};

export function ProjectCard({ title, category, year, href, cover }: ProjectCardProps) {
  return (
    <article>
      <a className={styles.card} href={href} data-cursor="view">
        {cover && (
          <Image
            alt={cover.alt}
            className={styles.cover}
            fill
            sizes="(max-width: 47.999rem) calc(100vw - 32px), calc(50vw - 24px)"
            src={cover.src}
          />
        )}
        <div className={styles.caption}>
          <div className={styles.meta}>
            <span>{category}</span>
            <time dateTime={String(year)}>{year}</time>
          </div>
          <h3 className={styles.title}>
            {title} <span aria-hidden="true">↗</span>
          </h3>
        </div>
      </a>
    </article>
  );
}
