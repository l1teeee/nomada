import Image from "next/image";
import Link from "next/link";
import type { SiteConfig } from "@/config/site.config";
import styles from "./site-header.module.css";

export function BrandMark({ branding, asHeading }: { branding: SiteConfig["branding"]; asHeading: boolean }) {
  const image = (
    <Image
      src={branding.symbol.src}
      width={branding.symbol.width}
      height={branding.symbol.height}
      alt={branding.alt}
      sizes="48px"
      quality={90}
      loading="eager"
      className={styles.brandImage}
    />
  );
  return asHeading ? <h1 className={styles.brand}>{image}</h1> : <Link href="/" className={styles.brand}>{image}</Link>;
}
