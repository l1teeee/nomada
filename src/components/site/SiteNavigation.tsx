import Link from "next/link";
import type { CSSProperties } from "react";
import type { SiteConfig } from "@/config/site.config";
import styles from "./site-header.module.css";

export function SiteNavigation({ navigation, currentPath }: { navigation: SiteConfig["navigation"]; currentPath: string }) {
  if (navigation.links.length === 0) return null;
  return (
    <nav aria-label={navigation.ariaLabel} className={styles.nav}>
      <ul className={styles.navList}>
        {navigation.links.map((link, index) => {
          const className = [styles.navLink, link.emphasis === "underline" && styles.navLinkUnderline, link.href === currentPath && styles.navLinkCurrent].filter(Boolean).join(" ");
          const content = (
            <>
              <span>{link.label}</span>
              {link.emphasis === "underline" && (
                <svg aria-hidden="true" viewBox="0 0 10 10" className={styles.navArrow}>
                  <path
                    d="M2 8 L8 2 M3.5 2 H8 V6.5"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    fill="none"
                  />
                </svg>
              )}
              {link.accessibleHint !== null && <span className="sr-only"> ({link.accessibleHint})</span>}
            </>
          );
          return (
            <li key={link.href} style={{ "--i": index } as CSSProperties}>
              {link.href === currentPath && link.closeWhenCurrent !== null ? (
                <Link
                  href={link.closeWhenCurrent.href}
                  transitionTypes={link.closeWhenCurrent.transitionTypes}
                  aria-label={link.closeWhenCurrent.accessibleLabel}
                  className={className}
                >
                  {content}
                </Link>
              ) : link.external ? (
                <a
                  href={link.href}
                  className={className}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-current={link.href === currentPath ? "page" : undefined}
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={className}
                  aria-current={link.href === currentPath ? "page" : undefined}
                  transitionTypes={link.transitionTypes}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
