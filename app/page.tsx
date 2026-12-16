"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { CSS } from "@/components/atlas/styles";
import GlobalCinematic from "@/components/atlas/GlobalCinematic";
import Hero from "@/components/atlas/Hero";
import ScrollLed from "@/components/atlas/ScrollLed";
import ProjectGallery from "@/components/atlas/ProjectGallery";
import StorySection from "@/components/atlas/StorySection";
import PartnersSection from "@/components/atlas/PartnersSection";
import { AboutSection, ProcessSection, ServicesSection } from "@/components/atlas/ServicesSection";
import ContactSection from "@/components/atlas/ContactSection";
import Footer from "@/components/atlas/Footer";
import type { Lang } from "@/components/atlas/data";

/**
 * ATLAS STUDIO — one continuous cinematic experience.
 *
 * The entire homepage is a single scroll-driven story on one fixed
 * Energy Fibres stage (GlobalCinematic): Act 01 Hero, Act 02 About
 * (+ story chapters, selected concepts), Act 03 Services, Act 04 the
 * six project worlds, Act 05 Process (+ pricing), Act 06 Contact
 * iris + footer. Content stays in the DOM, crawlable and functional;
 * without WebGL2 / with reduced motion the conventional site renders.
 */
export default function AtlasHome() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [reel, setReel] = useState(false);

  /* Scroll reveals for editorial content (entrances only — the
     environment itself is driven by the one global timeline). */
  useEffect(() => {
    const els = document.querySelectorAll(
      ".dk-partners .reveal, .dk-about .reveal, .dk-sec .reveal, .dk-contact .reveal, .dk-story .reveal, .dk-work .reveal"
    );
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="dk" dir={l === "ar" ? "rtl" : "ltr"}>
      <style>{CSS}</style>
      <GlobalCinematic>
        <ScrollLed />
        {/* ACT 01 — Hero / identity */}
        <Hero onReel={() => setReel(true)} />
        {/* ACT 02 — About / the studio */}
        <AboutSection />
        <StorySection />
        <PartnersSection />
        {/* ACT 03 — Services / what we create */}
        <ServicesSection />
        {/* ACT 04 — the six digital worlds */}
        <ProjectGallery reel={reel} setReel={setReel} />
        {/* ACT 05 — Process / how we work (+ pricing) */}
        <ProcessSection />
        {/* ACT 06 — Contact / final iris (pricing leads into it) */}
        <ContactSection />
        <Footer />
      </GlobalCinematic>
    </div>
  );
}
