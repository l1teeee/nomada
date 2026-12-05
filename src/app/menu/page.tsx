import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { MenuPanel } from "@/components/menu/MenuPanel";
import { MenuSections } from "@/components/menu/MenuSections";
import styles from "@/components/menu/menu.module.css";
import { siteConfig } from "@/config/site.config";
import { menuPanelImage, menuSections } from "@/content/menu";

export const metadata: Metadata = { title: "Menú · Nómada", description: "Cocktails de autor y cócteles clásicos de Nómada." };

export default function MenuPage() {
  return (
    <div className={styles.page}>
      <SiteHeader site={siteConfig} currentPath="/menu" brandAsHeading={false} />
      <MenuPanel image={menuPanelImage} />
      <main className={styles.content}>
        <h1 className={styles.title}>Menú</h1>
        <p className={styles.lede}>{siteConfig.statement}</p>
        <MenuSections sections={menuSections} />
        <footer className={styles.footer}>
          <a
            href={siteConfig.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            Instagram <svg aria-hidden="true" viewBox="0 0 10 10" className={styles.footerArrow}>
              <path
                d="M2 8 L8 2 M3.5 2 H8 V6.5"
                stroke="currentColor"
                strokeWidth="1.25"
                fill="none"
              />
            </svg> <span className="sr-only"> ({siteConfig.instagram.accessibleHint})</span>
          </a>
        </footer>
      </main>
    </div>
  );
}
