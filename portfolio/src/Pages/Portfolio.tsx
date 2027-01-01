import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import NavBar from "../Components/Portfolio/NavBar";
import HeroSection from "../Components/Portfolio/Hero";
import ProjectsSection from "../Components/Portfolio/Projects";
import SkillsSection from "../Components/Portfolio/Skills";
import AboutSection from "../Components/Portfolio/About";
import ContactSection from "../Components/Portfolio/Contact";
import Footer from "../Components/Portfolio/Footer";
import { usePreferences } from "../context/PreferencesContext";
import { getPortfolioContent } from "../data/portfolioContent";
import { useSeo } from "../seo/useSeo";
import { homeSeo } from "../seo/routes/home";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);

  useSeo({
    ...homeSeo,
    title: content.metaTitle,
    locale: lang === "ar" ? "ar_SA" : "en_US",
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
  });

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const target = document.getElementById(targetId);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const sections = content.nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [content.nav]);

  return (
    <div id="top" className="paper-grain min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <a
        href="#main-content"
        style={{ color: "var(--on-ink)" }}
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-sm"
      >
        {content.skipToContent}
      </a>

      <NavBar activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
