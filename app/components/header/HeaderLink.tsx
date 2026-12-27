"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type HeaderLinkProps = {
  hash: `#${string}`;
  className?: string;
  children: string;
};

export default function HeaderLink({ hash, className, children }: HeaderLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      className={className}
      href={`/${hash}`}
      aria-current={pathname === "/" && hash === "#top" ? "page" : undefined}
      onNavigate={(event) => {
        // Next skips navigation when the same fragment is selected again.
        if (pathname === "/" && window.location.hash === hash) {
          event.preventDefault();
          document.getElementById(hash.slice(1))?.scrollIntoView();
        }
      }}
    >
      {children}
    </Link>
  );
}
