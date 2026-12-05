import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { MenuSections } from "@/components/menu/MenuSections";
import styles from "@/components/menu/menu.module.css";
import { siteConfig } from "@/config/site.config";
import { menuImagesAreIllustrative, menuSections } from "@/content/menu";

export const metadata: Metadata = { title: "Menú · Nómada", description: "Cocktails de autor y cócteles clásicos de Nómada." };
export const viewport: Viewport = { themeColor: "#ececec", colorScheme: "light" };

export default function MenuPage() {
  return (
    <ViewTransition
      enter={{ "to-menu": "menu-enter", default: "none" }}
      exit={{ "from-menu": "menu-exit", default: "none" }}
      default="none"
    >
      <div className={styles.page}>
        <SiteHeader
          site={siteConfig}
          currentPath="/menu"
          brandAsHeading={false}
          brandTransitionTypes={["from-menu"]}
          surface="light"
        />
        <main className={styles.content}>
          <h1 className={styles.title}>Menú</h1>
          <MenuSections sections={menuSections} imagesAreIllustrative={menuImagesAreIllustrative} separator={siteConfig.branding.spiralInk} />
        </main>
      </div>
    </ViewTransition>
  );
}
