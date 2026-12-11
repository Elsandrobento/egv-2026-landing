"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EVENT_DATA, SponsorshipTierId } from "@/data/eventData";

interface NavbarProps {
  onOpenModal: (tier?: SponsorshipTierId) => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [activeHash, setActiveHash] = useState<string>("#o-evento");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const sections = EVENT_DATA.navLinks.map((item) =>
      item.href.replace("#", "")
    );

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveHash(href);
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-outline-variant/30">
        <div className="h-20 w-full px-gutter md:px-margin-desktop flex items-center justify-between">
          {/* Brand Monogram */}
          <a
            href="#o-evento"
            onClick={(e) => handleNavClick(e, "#o-evento")}
            className="group flex flex-col justify-center text-left focus:outline-none"
          >
            <span className="font-label-caps text-[0.875rem] text-primary tracking-[0.28em] uppercase transition-opacity duration-300 group-hover:opacity-80">
              EGV 2026
            </span>
            <span className="font-label-caps text-on-surface-variant uppercase tracking-[0.28em] text-[0.5625rem] opacity-75">
              {EVENT_DATA.meta.cityCountry}
            </span>
          </a>

          {/* Desktop Navigation (Fixed opacity:0 bug on 'O Evento' and connected all section IDs) */}
          <nav
            className="hidden lg:flex items-center gap-space-lg xl:gap-space-xl"
            aria-label="Navegação Principal"
          >
            {EVENT_DATA.navLinks.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-label-caps text-[0.6875rem] tracking-[0.22em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-primary font-semibold border-b border-primary pb-1"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions Right (Removed 'person' icon, added mobile drawer trigger) */}
          <div className="flex items-center gap-space-md">
            <button
              type="button"
              onClick={() => onOpenModal("Cota Leão — 30.000.000 Kz")}
              className="hidden sm:inline-flex items-center justify-center px-space-lg py-space-sm border border-primary/40 text-on-surface font-label-caps text-[0.6875rem] uppercase tracking-[0.22em] hover:border-primary hover:bg-primary/5 transition-all duration-300"
            >
              Ser Patrocinador
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-primary/30 bg-surface-container text-primary hover:border-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed top-20 right-0 bottom-0 w-full max-w-sm z-50 bg-surface-container-lowest border-l border-primary/30 p-gutter flex flex-col justify-between lg:hidden overflow-y-auto"
            >
              <div>
                <div className="pb-space-md mb-space-lg border-b border-outline-variant/30 flex items-center justify-between">
                  <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.26em]">
                    Índice do Conclave
                  </span>
                  <span className="font-metadata-num text-xs text-outline">
                    VOL. IV • 2026
                  </span>
                </div>

                <nav className="flex flex-col divide-y divide-outline-variant/20">
                  {EVENT_DATA.navLinks.map((item, idx) => {
                    const isActive = activeHash === item.href;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`py-space-md flex items-center justify-between font-label-caps text-xs uppercase tracking-[0.24em] transition-colors ${
                          isActive
                            ? "text-primary font-semibold"
                            : "text-on-surface hover:text-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-metadata-num text-[11px] text-outline">
                          0{idx + 1}
                        </span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-space-lg border-t border-outline-variant/30 space-y-space-md">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal("Cota Leão — 30.000.000 Kz");
                  }}
                  className="w-full py-space-md bg-primary text-on-primary font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] font-semibold text-center hover:bg-primary-fixed transition-all"
                >
                  Solicitar Patrocínio
                </button>
                <div className="text-center">
                  <span className="font-label-caps text-[9px] text-outline uppercase tracking-[0.22em] block">
                    19 de Dezembro de 2026 • Hotel Skyna
                  </span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
