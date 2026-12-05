import type { SiteConfig } from "@/config/site.config";
import { BrandMark } from "./BrandMark";
import { SiteNavigation } from "./SiteNavigation";
import styles from "./site-header.module.css";

export function SiteHeader({ site, currentPath, brandAsHeading, brandTransitionTypes, surface }: { site: SiteConfig; currentPath: string; brandAsHeading: boolean; brandTransitionTypes: string[]; surface: "dark" | "light" }) {
  return (
    <header className={surface === "light" ? `${styles.header} ${styles.headerOnLight}` : styles.header}>
      <BrandMark
        branding={site.branding}
        asHeading={brandAsHeading}
        brandTransitionTypes={brandTransitionTypes}
        surface={surface}
      />
      <SiteNavigation navigation={site.navigation} currentPath={currentPath} />
    </header>
  );
}
