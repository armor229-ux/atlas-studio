"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { CSS } from "@/components/atlas/styles";
import Hero from "@/components/atlas/Hero";
import ScrollLed from "@/components/atlas/ScrollLed";
import ProjectGallery from "@/components/atlas/ProjectGallery";
import StorySection from "@/components/atlas/StorySection";
import PartnersSection from "@/components/atlas/PartnersSection";
import ServicesSection, { AboutSection } from "@/components/atlas/ServicesSection";
import ContactSection from "@/components/atlas/ContactSection";
import Footer from "@/components/atlas/Footer";
import type { Lang } from "@/components/atlas/data";

/**
 * ATLAS STUDIO — dark luxury flagship homepage.
 * Built to the FIRST reference screenshot: obsidian black, champagne gold,
 * warm ivory; cinematic night-building hero; Our Projects 3x2 grid of real
 * demo screenshots; Selected Concepts; contact banner + working order form.
 * Components live in components/atlas/.
 */
export default function AtlasHome() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [reel, setReel] = useState(false);

  /* Scroll reveals for sections outside the gallery (the gallery observes
   * its own .reveal elements). */
  useEffect(() => {
    const els = document.querySelectorAll(".dk-partners .reveal, .dk-about .reveal, .dk-sec .reveal, .dk-contact .reveal, .dk-story .reveal");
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
      <ScrollLed />
      <Hero onReel={() => setReel(true)} />
      <ProjectGallery reel={reel} setReel={setReel} />
      <StorySection />
      <PartnersSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
