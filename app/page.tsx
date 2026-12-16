"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { CSS } from "@/components/atlas/styles";
import Header from "@/components/atlas/Header";
import InteractiveArc from "@/components/atlas/InteractiveArc";
import ProjectGallery from "@/components/atlas/ProjectGallery";
import StorySection from "@/components/atlas/StorySection";
import PartnersSection from "@/components/atlas/PartnersSection";
import { AboutSection, ProcessSection, ServicesSection } from "@/components/atlas/ServicesSection";
import ContactSection from "@/components/atlas/ContactSection";
import Footer from "@/components/atlas/Footer";
import type { Lang } from "@/components/atlas/data";

/**
 * ATLAS STUDIO — interactive spatial showcase.
 * The hero is a tactile 3D arc of the six real project websites
 * (drag / scroll / keys / Arc-Grid-Stack views / live preview),
 * followed by solid, readable editorial sections. The 3D is the
 * interface, not a background behind floating text.
 */
export default function AtlasHome() {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const [reel, setReel] = useState(false);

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
      <Header />
      <InteractiveArc />
      <AboutSection />
      <StorySection />
      <PartnersSection />
      <ServicesSection />
      <ProjectGallery reel={reel} setReel={setReel} />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
