import type { SiteConfig } from "@/config/site.config";
import { BrandMark } from "./BrandMark";
import { SiteNavigation } from "./SiteNavigation";
import styles from "./site-header.module.css";

export function SiteHeader({ site, currentPath, brandAsHeading }: { site: SiteConfig; currentPath: string; brandAsHeading: boolean }) {
  return (
    <header className={styles.header}>
      <BrandMark branding={site.branding} asHeading={brandAsHeading} />
      <SiteNavigation navigation={site.navigation} currentPath={currentPath} />
    </header>
  );
}
