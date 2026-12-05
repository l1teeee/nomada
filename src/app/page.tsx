import { ViewTransition } from "react";
import { NomadaHero } from "@/components/hero/NomadaHero";
import { heroConfig } from "@/config/hero.config";
import { siteConfig } from "@/config/site.config";

export default function Home() {
  return (
    <ViewTransition
      enter={{ "from-menu": "hero-enter", default: "none" }}
      exit={{ "to-menu": "hero-exit", default: "none" }}
      default="none"
    >
      <NomadaHero config={heroConfig} site={siteConfig} />
    </ViewTransition>
  );
}

