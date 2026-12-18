"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { CSS } from "@/components/atlas/styles";
import Hero from "@/components/atlas/Hero";
import StorySection from "@/components/atlas/StorySection";
import ProjectGallery from "@/components/atlas/ProjectGallery";
import ServicesSection, { AboutSection } from "@/components/atlas/ServicesSection";
import ContactSection, { PricingSection } from "@/components/atlas/ContactSection";
import FaqCalculator, { WhatsAppFloat } from "@/components/atlas/FaqCalculator";
import Footer from "@/components/atlas/Footer";
import GoldenCursor from "@/components/atlas/GoldenCursor";
import FlagshipLayer from "@/components/atlas/FlagshipLayer";
import Preloader from "@/components/atlas/Preloader";
import type { Lang } from "@/components/atlas/data";
import { PROFILE } from "@/components/atlas/heroImages";

/**
 * ATLAS STUDIO — complete redesign in a light editorial scene system:
 * lavender canvas, violet-to-peach gradients, huge tight grotesque
 * headlines with italic serif accents, pill buttons and eyebrow chips,
 * halftone Atlas forms, sticky story rail, peach showcase card,
 * manifesto, differentiator cards, orbital process, pricing,
 * calculator + FAQ, gradient final CTA and charcoal footer.
 * All content, projects, prices and languages are Atlas's own.
 */
export default function AtlasHome() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [reel, setReel] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll(".dk .reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((el, i) => { (el as HTMLElement).style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`; io.observe(el); });
    return () => io.disconnect();
  }, [l]);

  return (
    <div className="dk" dir={l === "ar" ? "rtl" : "ltr"} style={{ "--vy-profile": `url(${PROFILE})` } as React.CSSProperties}>
      <style>{CSS}</style>
      <Preloader />
      <div className="dk-grain" aria-hidden="true" />
      <GoldenCursor />
      <FlagshipLayer />
      <Hero />
      <ProjectGallery reel={reel} setReel={setReel} />
      <StorySection />
      <AboutSection />
      <ServicesSection />
      <PricingSection />
      <FaqCalculator />
      <ContactSection />
      <WhatsAppFloat />
      <Footer />
    </div>
  );
}
