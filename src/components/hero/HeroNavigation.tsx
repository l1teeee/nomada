import type { CSSProperties } from "react";
import type { HeroConfig } from "@/config/hero.config";
import styles from "./hero.module.css";

export function HeroNavigation({ navigation }: { navigation: HeroConfig["navigation"] }) {
  if (navigation.links.length === 0) return null;
  return (
    <nav aria-label={navigation.ariaLabel} className={styles.nav}>
      <ul className={styles.navList}>
        {navigation.links.map((link, index) => (
          <li key={link.href} style={{ "--i": index } as CSSProperties}>
            <a
              href={link.href}
              className={link.emphasis === "underline" ? `${styles.navLink} ${styles.navLinkUnderline}` : styles.navLink}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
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
              {link.accessibleHint !== null && <span className={styles.srOnly}> ({link.accessibleHint})</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
