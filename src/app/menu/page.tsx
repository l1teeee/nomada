import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import Image from "next/image";
import { SiteHeader } from "@/components/site/SiteHeader";
import { formatIndex, MenuSections } from "@/components/menu/MenuSections";
import styles from "@/components/menu/menu.module.css";
import { siteConfig } from "@/config/site.config";
import { menuSections } from "@/content/menu";

const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-menu-mono", display: "swap" });

export const metadata: Metadata = { title: "Menú · Nómada", description: "Cocktails de autor y cócteles clásicos de Nómada." };
export const viewport: Viewport = { themeColor: "#f3f0e8", colorScheme: "light" };

export default function MenuPage() {
  return (
    <div className={`${styles.page} ${plexMono.variable}`}>
      <SiteHeader
        site={siteConfig}
        currentPath="/menu"
        brandAsHeading={false}
        surface="light"
      />
      <main className={styles.content}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Menú</h1>
          <ul className={styles.introMeta}>
            {menuSections.map((section) => <li key={section.id}>{section.title} — {formatIndex(section.items.length)}</li>)}
          </ul>
        </div>
        <MenuSections sections={menuSections} />
        <footer className={styles.footer}>
          <p className={styles.footerStatement}>{siteConfig.statement}</p>
          <Image
            src={siteConfig.branding.logoInk.src}
            width={siteConfig.branding.logoInk.width}
            height={siteConfig.branding.logoInk.height}
            alt={siteConfig.branding.alt}
            sizes="64px"
            quality={90}
            className={styles.footerLogo}
          />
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
