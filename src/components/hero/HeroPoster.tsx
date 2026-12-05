import { getImageProps } from "next/image";
import type { HeroConfig } from "@/config/hero.config";
import styles from "./hero.module.css";

export function HeroPoster({ media }: { media: HeroConfig["media"] }) {
  const { props: desktopRest } = getImageProps({
    ...media.desktopPoster,
    alt: "",
    sizes: "100vw",
    quality: 90,
    loading: "eager",
    fetchPriority: "high",
  });
  const mobileSrcSet = media.mobilePoster
    ? getImageProps({
        ...media.mobilePoster,
        alt: "",
        sizes: "100vw",
        quality: 90,
        loading: "eager",
        fetchPriority: "high",
      }).props.srcSet
    : undefined;
  return (
    <picture className={styles.poster}>
      {media.mobilePoster && <source media={media.portraitQuery} srcSet={mobileSrcSet} />}
      <img {...desktopRest} alt="" className={styles.posterImage} />
    </picture>
  );
}
