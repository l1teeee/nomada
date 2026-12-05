import Image from "next/image";
import Link from "next/link";
import type { SiteConfig } from "@/config/site.config";
import styles from "./site-header.module.css";

export function BrandMark({ branding, asHeading, brandTransitionTypes, surface }: { branding: SiteConfig["branding"]; asHeading: boolean; brandTransitionTypes: string[]; surface: "dark" | "light" }) {
  const symbol = surface === "light" ? branding.symbolInk : branding.symbol;
  const image = (
    <Image
      src={symbol.src}
      width={symbol.width}
      height={symbol.height}
      alt={branding.alt}
      sizes="48px"
      quality={90}
      loading="eager"
      className={styles.brandImage}
    />
  );
  return asHeading ? <h1 className={styles.brand}>{image}</h1> : <Link href="/" className={styles.brand} transitionTypes={brandTransitionTypes}>{image}</Link>;
}
