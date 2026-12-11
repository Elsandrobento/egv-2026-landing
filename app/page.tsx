"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import GoldShaderBg from "@/components/GoldShaderBg";
import CountdownTimer from "@/components/CountdownTimer";
import SponsorshipModal from "@/components/SponsorshipModal";
import { EVENT_DATA, SponsorshipTierId } from "@/data/eventData";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

function BrazilFlagSvg({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-label="Bandeira do Brasil"
      role="img"
      className={className}
    >
      <rect width="28" height="20" rx="1" fill="#009C3B" />
      <polygon points="14,2.4 25.2,10 14,17.6 2.8,10" fill="#FFDF00" />
      <circle cx="14" cy="10" r="4.3" fill="#002776" />
      <path
        d="M10.1 9.5 Q14 7.7 17.9 10.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<SponsorshipTierId>(
    "Cota Leão — 30.000.000 Kz"
  );

  const openSponsorshipModal = (
    tier: SponsorshipTierId = "Cota Leão — 30.000.000 Kz"
  ) => {
    setSelectedTier(tier);
    setModalOpen(true);
  };

  const heroGalleryItem = EVENT_DATA.gallery.items.find(
    (item) => item.layout === "hero-left"
  );
  const stackTopItem = EVENT_DATA.gallery.items.find(
    (item) => item.layout === "stack-top"
  );
  const stackBottomItem = EVENT_DATA.gallery.items.find(
    (item) => item.layout === "stack-bottom"
  );
  const bottomColItems = EVENT_DATA.gallery.items.filter(
    (item) => item.layout === "bottom-col"
  );

  return (
    <>
      <Navbar onOpenModal={openSponsorshipModal} />

      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full text-on-surface">
          {/* ==========================================
              1. HERO SECTION: CINEMATIC EDITORIAL SPREAD
             ========================================== */}
          <section
            id="o-evento"
            className="relative w-full overflow-hidden bg-surface-container-lowest px-gutter md:px-margin-desktop py-space-2xl md:py-space-3xl border-b border-outline-variant/30"
          >
            {/* WebGL Animated Background Shader: Liquid Gold Ribbons & Embers */}
            <GoldShaderBg />

            {/* Atmospheric Sovereign Radial Background & Vignette */}
            <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(223,192,122,0.10)_0%,rgba(14,14,15,0.72)_75%)]" />
            <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-surface/60 via-transparent to-surface-container-lowest/90" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center"
            >
              {/* Eyebrow Monogram Badge */}
              <div className="inline-flex items-center gap-space-sm px-4 py-1.5 bg-surface-container-high/80 border border-primary/30 backdrop-blur-md mb-space-lg shadow-sm">
                <span className="w-1.5 h-1.5 bg-primary rotate-45 inline-block opacity-80" />
                <span className="font-label-caps text-[10px] md:text-[11px] text-primary/90 tracking-[0.28em] uppercase">
                  {EVENT_DATA.hero.eyebrow}
                </span>
                <span className="w-1.5 h-1.5 bg-primary rotate-45 inline-block opacity-80" />
              </div>

              {/* Main Monumental Serif Title */}
              <h1 className="font-display-hero text-headline-lg-mobile md:text-display-hero text-on-surface tracking-tight max-w-5xl uppercase leading-[1.08] mb-space-lg editorial-balance">
                <span className="block tracking-[-0.015em] font-light">
                  {EVENT_DATA.hero.titleLine1}
                </span>
                <span className="block italic font-light text-primary font-display-hero tracking-normal lowercase first-letter:uppercase text-[0.88em] mt-1">
                  {EVENT_DATA.hero.titleLine2}
                </span>
              </h1>

              {/* Subtitle Manifesto */}
              <p className="font-body-lg text-body-lg text-[#cfc5b4] max-w-3xl mx-auto font-light leading-[1.8] mb-space-2xl editorial-balance">
                {EVENT_DATA.hero.subtitle}
              </p>

              {/* Luxury Countdown Frame */}
              <CountdownTimer />

              {/* Sovereign Metadata Strip */}
              <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/30 border-y border-outline-variant/30 py-space-md mb-space-2xl text-left">
                <div className="px-space-md py-space-sm flex items-center gap-space-md">
                  <span className="material-symbols-outlined text-primary text-2xl shrink-0">
                    calendar_today
                  </span>
                  <div>
                    <span className="block font-label-caps text-[10px] text-outline uppercase tracking-[0.24em] mb-0.5">
                      Data Solene
                    </span>
                    <span className="font-title-editorial text-title-editorial text-on-surface">
                      {EVENT_DATA.meta.dateDisplay}
                    </span>
                  </div>
                </div>

                <div className="px-space-md py-space-sm flex items-center gap-space-md">
                  <span className="material-symbols-outlined text-primary text-2xl shrink-0">
                    schedule
                  </span>
                  <div>
                    <span className="block font-label-caps text-[10px] text-outline uppercase tracking-[0.24em] mb-0.5">
                      Horário Oficial
                    </span>
                    <span className="font-title-editorial text-title-editorial text-on-surface">
                      {EVENT_DATA.meta.timeDisplay}{" "}
                      <span className="text-xs text-on-surface-variant font-light">
                        {EVENT_DATA.meta.accreditationDisplay}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="px-space-md py-space-sm flex items-center gap-space-md">
                  <span className="material-symbols-outlined text-primary text-2xl shrink-0">
                    apartment
                  </span>
                  <div>
                    <span className="block font-label-caps text-[10px] text-outline uppercase tracking-[0.24em] mb-0.5">
                      Sede do Conclave
                    </span>
                    <span className="font-title-editorial text-title-editorial text-on-surface">
                      {EVENT_DATA.meta.venueDisplay}
                    </span>
                  </div>
                </div>
              </div>

              {/* Executive CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-space-md w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() =>
                    openSponsorshipModal("Cota Leão — 30.000.000 Kz")
                  }
                  className="w-full sm:w-auto px-space-2xl py-space-md bg-primary text-on-primary font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] font-semibold hover:bg-primary-fixed transition-all duration-300 text-center shadow-lg"
                >
                  {EVENT_DATA.hero.primaryCta}
                </button>
                <a
                  href="#programa"
                  className="w-full sm:w-auto px-space-xl py-space-md border border-primary/50 text-on-surface hover:border-primary hover:bg-primary/5 font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] transition-all duration-300 text-center"
                >
                  {EVENT_DATA.hero.secondaryCta}
                </a>
              </div>
            </motion.div>
          </section>

          {/* ==========================================
              2. 5 MOMENTOS DA 4ª EDIÇÃO (#momentos)
             ========================================== */}
          <section
            id="momentos"
            className="w-full bg-surface-container-low px-gutter md:px-margin-desktop py-space-2xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              <motion.div
                {...fadeUp}
                className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl pb-space-md border-b border-outline-variant/30 gap-space-sm"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase block mb-1">
                    {EVENT_DATA.editionMoments.tag}
                  </span>
                  <h2 className="font-headline-md text-headline-lg-mobile md:text-headline-md text-on-surface font-light">
                    {EVENT_DATA.editionMoments.title}
                  </h2>
                </div>
                <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.24em]">
                  Formato Exclusivo • Vol. IV
                </span>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
                {EVENT_DATA.editionMoments.items.map((moment, idx) => (
                  <motion.a
                    key={moment.number}
                    href={moment.href || "#programa"}
                    {...fadeUp}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: "easeOut",
                    }}
                    className="bg-surface-container-lowest/80 border border-outline-variant/30 hover:border-primary/50 p-space-lg transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-space-md">
                        <span className="font-display-hero text-2xl text-primary/50 font-light">
                          {moment.number}
                        </span>
                        <span className="material-symbols-outlined text-primary text-xl">
                          {moment.icon}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-title-editorial text-on-surface mb-2 group-hover:text-primary transition-colors">
                        {moment.title}
                      </h3>
                    </div>
                    <div>
                      <p className="font-body-sm text-xs text-[#cfc5b4] font-light leading-relaxed">
                        {moment.description}
                      </p>
                      {moment.moderatorNote && (
                        <div className="pt-space-sm mt-space-sm border-t border-outline-variant/20 font-label-caps text-[9px] text-primary/90 uppercase tracking-[0.18em]">
                          {moment.moderatorNote}
                        </div>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              3. ORADORES CONFIRMADOS (#oradores)
             ========================================== */}
          <section
            id="oradores"
            className="w-full bg-surface px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <motion.div
                {...fadeUp}
                className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl pb-space-lg border-b border-outline-variant/30 gap-space-md"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase block mb-1">
                    {EVENT_DATA.speakers.tag}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-light">
                    {EVENT_DATA.speakers.title}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-[#cfc5b4] max-w-md font-light leading-[1.7]">
                  {EVENT_DATA.speakers.subtitle}
                </p>
              </motion.div>

              {/* 6 Speaker Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg items-stretch">
                {EVENT_DATA.speakers.items.map((speaker, idx) => (
                  <motion.article
                    key={speaker.id}
                    {...fadeUp}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: "easeOut",
                    }}
                    className="bg-surface-container border border-outline-variant/30 hover:border-primary/50 transition-all duration-300 flex flex-col group overflow-hidden"
                  >
                    {/* Portrait Area (B&W default, full color on hover) */}
                    <div className="relative aspect-[4/5] bg-surface-container-lowest overflow-hidden border-b border-outline-variant/25">
                      {speaker.image ? (
                        <>
                          <img
                            src={speaker.image}
                            alt={speaker.imageAlt}
                            className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-80 pointer-events-none" />
                        </>
                      ) : (
                        <div className="relative w-full h-full flex flex-col items-center justify-center p-space-lg bg-[radial-gradient(circle_at_50%_40%,rgba(223,192,122,0.09)_0%,rgba(14,14,15,0.95)_75%)]">
                          <div className="w-full h-full border border-primary/20 flex flex-col items-center justify-center gap-3">
                            <span className="font-display-hero text-5xl text-primary/40 font-light tracking-widest">
                              {speaker.initials}
                            </span>
                            <span className="font-label-caps text-[9px] text-outline uppercase tracking-[0.26em]">
                              Retrato Oficial • Em Breve
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Top-left Country / Flag Pill */}
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-surface-container-lowest/90 border border-primary/40 backdrop-blur-sm inline-flex items-center gap-2">
                        {speaker.showFlag && speaker.countryCode === "BR" ? (
                          <>
                            <BrazilFlagSvg className="w-5 h-3.5 rounded-[1px] shrink-0" />
                            <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.2em]">
                              Brasil
                            </span>
                          </>
                        ) : (
                          <span className="font-label-caps text-[10px] text-primary/90 uppercase tracking-[0.2em]">
                            {speaker.country}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Speaker Body */}
                    <div className="p-space-lg flex-1 flex flex-col">
                      <div className="flex items-center gap-2 font-label-caps text-[10px] text-outline uppercase tracking-[0.22em] mb-1.5">
                        {speaker.showFlag && speaker.countryCode === "BR" ? (
                          <>
                            <BrazilFlagSvg className="w-4 h-3 rounded-[1px] shrink-0" />
                            <span>Orador Internacional</span>
                          </>
                        ) : (
                          <span>Orador Confirmado</span>
                        )}
                      </div>

                      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1.5">
                        {speaker.name}
                      </h3>

                      <p className="font-body-sm text-body-sm text-primary/90 font-medium leading-snug mb-space-md pb-space-md border-b border-outline-variant/25">
                        {speaker.role}
                      </p>

                      <div className="space-y-3 font-body-sm text-body-sm text-[#cfc5b4] font-light leading-relaxed">
                        {speaker.bioParagraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              4. MESTRE DE CERIMÓNIAS & MODERADORES (#moderacao)
             ========================================== */}
          <section
            id="moderacao"
            className="w-full bg-surface-container-lowest px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <motion.div
                {...fadeUp}
                className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl pb-space-lg border-b border-outline-variant/30 gap-space-md"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase block mb-1">
                    {EVENT_DATA.leadership.tag}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-light">
                    {EVENT_DATA.leadership.title}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-[#cfc5b4] max-w-md font-light leading-[1.7]">
                  {EVENT_DATA.leadership.subtitle}
                </p>
              </motion.div>

              {/* Featured Host: Magnata Marleyh Selo */}
              <motion.article
                {...fadeUp}
                className="grid grid-cols-1 lg:grid-cols-12 bg-surface-container border border-primary/40 overflow-hidden mb-space-xl group hover:border-primary/70 transition-all duration-300 shadow-2xl"
              >
                <div className="lg:col-span-4 aspect-[4/5] lg:aspect-auto lg:min-h-[420px] bg-surface-container-lowest relative overflow-hidden border-b lg:border-b-0 lg:border-r border-outline-variant/25">
                  {EVENT_DATA.leadership.host.image ? (
                    <>
                      <img
                        src={EVENT_DATA.leadership.host.image}
                        alt={EVENT_DATA.leadership.host.imageAlt}
                        className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-80 pointer-events-none" />
                    </>
                  ) : (
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-space-lg bg-[radial-gradient(circle_at_50%_40%,rgba(223,192,122,0.10)_0%,rgba(14,14,15,0.95)_75%)]">
                      <div className="w-full h-full min-h-[280px] border border-primary/25 flex flex-col items-center justify-center gap-3 p-space-md text-center">
                        <span className="font-display-hero text-5xl text-primary/45 font-light tracking-widest">
                          {EVENT_DATA.leadership.host.initials}
                        </span>
                        <span className="font-label-caps text-[9px] text-outline uppercase tracking-[0.26em]">
                          Retrato Oficial • Em Breve
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-surface-container-lowest/95 border border-primary/40 backdrop-blur-sm inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-primary rotate-45 inline-block" />
                    <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.2em]">
                      Mestre de Cerimónias
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 p-space-xl flex flex-col justify-center">
                  <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.22em] mb-2 block">
                    {EVENT_DATA.leadership.host.sessionBadge}
                  </span>

                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2 font-light">
                    {EVENT_DATA.leadership.host.name}
                  </h3>

                  <p className="font-body-sm text-body-sm text-primary/90 font-medium leading-snug mb-space-md pb-space-md border-b border-outline-variant/25">
                    {EVENT_DATA.leadership.host.role}
                  </p>

                  <div className="space-y-3 font-body-sm text-body-sm text-[#cfc5b4] font-light leading-relaxed">
                    {EVENT_DATA.leadership.host.bioParagraphs.map(
                      (paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      )
                    )}
                  </div>
                </div>
              </motion.article>

              {/* Session Moderators Sub-Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg items-stretch">
                {EVENT_DATA.leadership.moderators.map((moderator, idx) => (
                  <motion.article
                    key={moderator.id}
                    {...fadeUp}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: "easeOut",
                    }}
                    className="bg-surface-container border border-outline-variant/30 hover:border-primary/50 transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 overflow-hidden group"
                  >
                    <div className="sm:col-span-5 relative aspect-[4/5] sm:aspect-auto sm:min-h-[300px] bg-surface-container-lowest overflow-hidden border-b sm:border-b-0 sm:border-r border-outline-variant/25">
                      {moderator.image && (
                        <>
                          <img
                            src={moderator.image}
                            alt={moderator.imageAlt}
                            className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-80 pointer-events-none" />
                        </>
                      )}

                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-surface-container-lowest/95 border border-primary/40 backdrop-blur-sm inline-flex items-center gap-1.5">
                        <span className="font-label-caps text-[9px] text-primary uppercase tracking-[0.18em]">
                          {moderator.sessionBadge}
                        </span>
                      </div>
                    </div>

                    <div className="sm:col-span-7 p-space-lg flex flex-col justify-center">
                      <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.2em] mb-1.5 block">
                        Moderação de Sessão
                      </span>

                      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1.5">
                        {moderator.name}
                      </h3>

                      <p className="font-body-sm text-body-sm text-primary/90 font-medium leading-snug mb-space-md pb-space-md border-b border-outline-variant/25">
                        {moderator.role}
                      </p>

                      <div className="space-y-2.5 font-body-sm text-body-sm text-[#cfc5b4] font-light leading-relaxed">
                        {moderator.bioParagraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              5. HOMENAGEADOS — ORADORES DA 1ª EDIÇÃO (#homenageados)
             ========================================== */}
          <section
            id="homenageados"
            className="w-full bg-surface px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <motion.div
                {...fadeUp}
                className="flex flex-col lg:flex-row lg:items-end justify-between mb-space-2xl pb-space-lg border-b border-outline-variant/30 gap-space-md"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase block mb-1">
                    {EVENT_DATA.honorees.tag}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-light mb-space-xs">
                    {EVENT_DATA.honorees.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container border border-primary/30">
                      <span className="material-symbols-outlined text-primary text-sm">
                        workspace_premium
                      </span>
                      <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.2em]">
                        Oradores Pioneiros • 1ª Edição 2023
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest border border-outline-variant/40">
                      <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.18em]">
                        Moderação: Anídio Serrote
                      </span>
                    </div>
                  </div>
                </div>
                <p className="font-body-md text-body-md text-[#cfc5b4] max-w-lg font-light leading-[1.7]">
                  {EVENT_DATA.honorees.subtitle}
                </p>
              </motion.div>

              {/* 6 Honoree Cards (3 columns x 2 rows) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg items-stretch">
                {EVENT_DATA.honorees.items.map((honoree, idx) => (
                  <motion.article
                    key={honoree.id}
                    {...fadeUp}
                    transition={{
                      duration: 0.6,
                      delay: (idx % 3) * 0.08,
                      ease: "easeOut",
                    }}
                    className="bg-surface-container border border-outline-variant/30 hover:border-primary/50 transition-all duration-300 flex flex-col group overflow-hidden"
                  >
                    {/* Portrait Area (B&W default, full color on hover) */}
                    <div className="relative aspect-[4/5] bg-surface-container-lowest overflow-hidden border-b border-outline-variant/25">
                      <img
                        src={honoree.image}
                        alt={honoree.imageAlt}
                        className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-80 pointer-events-none" />

                      {/* Top-left Gold Tribute Badge */}
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-surface-container-lowest/95 border border-primary/40 backdrop-blur-sm inline-flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-primary text-xs">
                          workspace_premium
                        </span>
                        <span className="font-label-caps text-[9px] text-primary uppercase tracking-[0.18em]">
                          {honoree.badge}
                        </span>
                      </div>
                    </div>

                    {/* Honoree Body */}
                    <div className="p-space-lg flex-1 flex flex-col">
                      <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.2em] mb-1.5 block">
                        Orador da 1ª Edição (2023) • Homenageado Vol. IV
                      </span>

                      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1.5">
                        {honoree.name}
                      </h3>

                      <p className="font-body-sm text-body-sm text-primary/90 font-medium leading-snug mb-space-md pb-space-md border-b border-outline-variant/25">
                        {honoree.role}
                      </p>

                      <div className="space-y-2.5 font-body-sm text-body-sm text-[#cfc5b4] font-light leading-relaxed">
                        {honoree.bioParagraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              6. PROGRAMA OFICIAL DO EVENTO (DETAILED AGENDA)
             ========================================== */}
          <section
            id="programa"
            className="w-full bg-surface-container-lowest px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <motion.div
                {...fadeUp}
                className="text-center max-w-3xl mx-auto mb-space-2xl"
              >
                <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase block mb-space-xs">
                  {EVENT_DATA.program.tag}
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-space-sm font-light">
                  {EVENT_DATA.program.title}
                </h2>
                <p className="font-body-lg text-body-lg text-[#cfc5b4] font-light leading-relaxed">
                  {EVENT_DATA.program.subtitle}
                </p>
              </motion.div>

              {/* Timeline Rail */}
              <div className="space-y-space-md">
                {/* Morning Items */}
                {EVENT_DATA.program.morningSchedule.map((item, idx) => (
                  <motion.div
                    key={item.time}
                    {...fadeUp}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.04,
                      ease: "easeOut",
                    }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-space-md p-space-lg bg-surface-container/40 border border-outline-variant/20 hover:border-primary/40 transition-colors"
                  >
                    <div className="md:col-span-3 flex md:flex-col items-baseline md:items-start justify-between">
                      <span className="font-metadata-num font-num-tabular text-metadata-num text-primary font-medium tracking-wide">
                        {item.time}
                      </span>
                      <span
                        className={`font-label-caps text-[10px] uppercase tracking-[0.2em] ${
                          item.isPrimaryBadge ? "text-primary" : "text-outline"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div className="md:col-span-9">
                      {item.highlightBadge && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 text-[0.5625rem] font-label-caps uppercase bg-primary/10 text-primary border border-primary/30 tracking-[0.18em]">
                            {item.highlightBadge}
                          </span>
                        </div>
                      )}
                      <h3 className="font-headline-sm text-title-editorial text-on-surface mb-1">
                        {item.title}{" "}
                        {item.subtitle && (
                          <span className="text-sm font-light text-on-surface-variant font-body-sm">
                            {item.subtitle}
                          </span>
                        )}
                      </h3>
                      {item.role && (
                        <p className="font-body-sm text-body-sm text-outline mb-2">
                          {item.role}
                        </p>
                      )}
                      {item.description && (
                        <p className="font-body-md text-body-md text-[#cfc5b4] font-light">
                          {item.time === "10h00" ? (
                            <>
                              Discurso solene de boas-vindas e apresentação da
                              visão estratégica da 4ª Edição pelo{" "}
                              <strong className="text-on-surface font-semibold">
                                Dr. Zacarias Samba
                              </strong>
                              .
                            </>
                          ) : (
                            item.description
                          )}
                        </p>
                      )}
                      {item.officialTheme && (
                        <p className="font-body-md text-body-md text-[#cfc5b4] font-light">
                          <span className="text-primary italic font-headline-sm text-[0.95rem]">
                            Tema Oficial:
                          </span>{" "}
                          {item.officialTheme}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* ==========================================
                    FEATURE PANEL BOX (HIGHLIGHTED SECTION)
                   ========================================== */}
                <motion.div
                  {...fadeUp}
                  className="relative bg-surface-container-high/90 border-2 border-primary/40 p-space-xl my-space-xl shadow-2xl overflow-hidden"
                >
                  <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-space-lg border-b border-primary/20 gap-space-sm mb-space-xl">
                    <div>
                      <span className="font-label-caps text-[10px] md:text-[11px] text-primary uppercase tracking-[0.28em] block mb-1">
                        {EVENT_DATA.program.highLevelPanel.eyebrow}
                      </span>
                      <h3 className="font-headline-md text-headline-md text-on-surface font-light">
                        {EVENT_DATA.program.highLevelPanel.title}
                      </h3>
                      <p className="font-label-caps text-[10px] text-outline uppercase tracking-[0.22em] mt-1">
                        {EVENT_DATA.program.highLevelPanel.countries}
                      </p>
                    </div>
                    <div className="bg-surface-container-lowest px-space-md py-space-sm border border-primary/30 shrink-0">
                      <span className="font-metadata-num font-num-tabular text-metadata-num text-primary font-medium tracking-wide">
                        {EVENT_DATA.program.highLevelPanel.time}
                      </span>
                    </div>
                  </div>

                  <div className="mb-space-xl">
                    <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.22em] block mb-2">
                      {EVENT_DATA.program.highLevelPanel.themeLabel}
                    </span>
                    <p className="font-title-editorial text-title-editorial md:text-headline-sm text-primary italic font-headline-md leading-relaxed editorial-balance">
                      {EVENT_DATA.program.highLevelPanel.themeTitle}
                    </p>
                  </div>

                  {/* 4 Oradores do Painel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
                    {EVENT_DATA.program.highLevelPanel.panelists.map(
                      (panelist) => (
                        <div
                          key={panelist.name}
                          className="bg-surface-container-lowest p-space-lg border border-outline-variant/30 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.2em]">
                                {panelist.badge}
                              </span>
                              {panelist.country === "BR" ? (
                                <BrazilFlagSvg className="w-5 h-3.5 rounded-[1px] shrink-0" />
                              ) : (
                                <span className="material-symbols-outlined text-outline text-lg">
                                  public
                                </span>
                              )}
                            </div>
                            <h4 className="font-headline-sm text-headline-sm text-on-surface mb-1">
                              {panelist.name}
                            </h4>
                            <p className="font-body-sm text-body-sm text-outline mb-3">
                              {panelist.role}
                            </p>
                            <div className="p-space-sm bg-surface-container border-l-2 border-primary">
                              <span className="font-label-caps text-[10px] text-on-surface-variant block mb-1 tracking-[0.16em]">
                                Abordagem:
                              </span>
                              <p className="font-body-sm text-body-sm text-on-surface italic font-light leading-relaxed">
                                {panelist.topic}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </motion.div>

                {/* Afternoon Items */}
                {EVENT_DATA.program.afternoonSchedule.map((item, idx) => (
                  <motion.div
                    key={item.time}
                    {...fadeUp}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.04,
                      ease: "easeOut",
                    }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-space-md p-space-lg bg-surface-container/40 border border-outline-variant/20 hover:border-primary/40 transition-colors"
                  >
                    <div className="md:col-span-3 flex md:flex-col items-baseline md:items-start justify-between">
                      <span className="font-metadata-num font-num-tabular text-metadata-num text-primary font-medium tracking-wide">
                        {item.time}
                      </span>
                      <span
                        className={`font-label-caps text-[10px] uppercase tracking-[0.2em] ${
                          item.isPrimaryBadge ? "text-primary" : "text-outline"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div className="md:col-span-9">
                      <h3 className="font-headline-sm text-title-editorial text-on-surface mb-1">
                        {item.title}
                      </h3>
                      <p className="font-body-md text-body-md text-[#cfc5b4] font-light">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              7. INGRESSOS (#ingressos)
             ========================================== */}
          <section
            id="ingressos"
            className="w-full bg-surface px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <motion.div
                {...fadeUp}
                className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl pb-space-lg border-b border-outline-variant/30 gap-space-md"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 uppercase tracking-[0.28em] block mb-1">
                    {EVENT_DATA.tickets.tag}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-light">
                    {EVENT_DATA.tickets.title}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-[#cfc5b4] max-w-md font-light leading-[1.7]">
                  {EVENT_DATA.tickets.subtitle}
                </p>
              </motion.div>

              {/* 3 Ticket Tiers */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg items-stretch">
                {EVENT_DATA.tickets.items.map((ticket, idx) => (
                  <motion.article
                    key={ticket.id}
                    {...fadeUp}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: "easeOut",
                    }}
                    className={
                      ticket.isFeatured
                        ? "relative bg-surface-container-high border-2 border-primary p-space-xl flex flex-col justify-between shadow-2xl"
                        : ticket.isVip
                          ? "relative bg-surface-container border border-primary/40 hover:border-primary/70 p-space-xl flex flex-col justify-between shadow-xl transition-all duration-300"
                          : "relative bg-surface-container border border-outline-variant/40 hover:border-primary/50 p-space-xl flex flex-col justify-between transition-all duration-300"
                    }
                  >
                    {ticket.badgeTop && (
                      <div
                        className={
                          ticket.isFeatured
                            ? "absolute -top-3.5 right-6 px-3 py-0.5 bg-primary text-on-primary font-label-caps text-[9px] uppercase tracking-[0.22em] font-semibold shadow-md"
                            : "absolute -top-3.5 right-6 px-3 py-0.5 bg-surface-container-lowest border border-primary/50 text-primary font-label-caps text-[9px] uppercase tracking-[0.22em] shadow-md"
                        }
                      >
                        {ticket.badgeTop}
                      </div>
                    )}

                    <div>
                      <div
                        className={`pb-space-md mb-space-lg border-b ${
                          ticket.isFeatured
                            ? "border-primary/25"
                            : "border-outline-variant/30"
                        }`}
                      >
                        <span
                          className={`font-label-caps text-[10px] uppercase tracking-[0.24em] block mb-1 ${
                            ticket.isFeatured ? "text-primary" : "text-outline"
                          }`}
                        >
                          {ticket.categoryLabel}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-md">
                          {ticket.name}
                        </h3>
                        <div className="flex items-baseline gap-2">
                          <span
                            className={`font-display-hero font-num-tabular text-headline-md md:text-headline-lg leading-none ${
                              ticket.isFeatured
                                ? "text-primary font-normal"
                                : "text-on-surface font-light"
                            }`}
                          >
                            {ticket.price}
                          </span>
                          <span className="font-label-caps text-xs text-primary/90 uppercase tracking-[0.2em]">
                            {ticket.currency}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-space-sm mb-space-lg">
                        {ticket.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-space-sm font-body-sm text-body-sm text-on-surface font-light"
                          >
                            <span className="material-symbols-outlined text-primary text-base shrink-0 mt-0.5">
                              {ticket.isFeatured ? "verified" : "check_circle"}
                            </span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      {ticket.exclusivityNote && (
                        <div className="p-space-sm mb-space-lg bg-surface-container-lowest border-l-2 border-primary font-label-caps text-[10px] text-primary uppercase tracking-[0.18em]">
                          {ticket.exclusivityNote}
                        </div>
                      )}

                      <a
                        href={`https://wa.me/${EVENT_DATA.meta.whatsappNumber}?text=${encodeURIComponent(ticket.whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          ticket.isFeatured
                            ? "w-full py-space-md px-space-md bg-primary text-on-primary font-label-caps text-[0.6875rem] uppercase tracking-[0.2em] font-semibold text-center hover:bg-primary-fixed transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                            : "w-full py-space-md px-space-md border border-primary/50 text-on-surface font-label-caps text-[0.6875rem] uppercase tracking-[0.2em] font-medium text-center hover:border-primary hover:bg-primary/5 transition-all duration-300 flex items-center justify-center gap-2"
                        }
                      >
                        <span className="material-symbols-outlined text-sm">
                          confirmation_number
                        </span>
                        <span>{ticket.ctaLabel}</span>
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              8. O LEGADO — EDIÇÕES ANTERIORES (MONOGRAPH CARDS)
             ========================================== */}
          <section
            id="legado"
            className="w-full bg-surface-container-lowest px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <motion.div
                {...fadeUp}
                className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl pb-space-lg border-b border-outline-variant/30 gap-space-md"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase block mb-1">
                    {EVENT_DATA.legacy.tag}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-light">
                    {EVENT_DATA.legacy.title}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-[#cfc5b4] max-w-md font-light leading-[1.7]">
                  {EVENT_DATA.legacy.description}
                </p>
              </motion.div>

              {/* 3 Monograph Cards: Black & White by default, color on hover */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                {EVENT_DATA.legacy.editions.map((edition, idx) => (
                  <motion.div
                    key={edition.volLabel}
                    {...fadeUp}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.1,
                      ease: "easeOut",
                    }}
                    className="bg-surface-container p-space-lg border border-outline-variant/30 flex flex-col justify-between group hover:border-primary/50 transition-all duration-300"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-surface-container-lowest mb-space-lg relative">
                        <img
                          src={edition.image}
                          alt={edition.imageAlt}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 contrast-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-75 pointer-events-none" />
                        <div className="absolute top-2 left-2 px-2 py-1 bg-surface-container-lowest/90 border border-primary/40 font-metadata-num font-num-tabular text-xs text-primary font-medium">
                          {edition.volLabel}
                        </div>
                      </div>
                      <span className="font-display-hero text-headline-lg text-primary/30 font-light block mb-1">
                        {edition.roman}
                      </span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2 font-normal">
                        {edition.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-[#cfc5b4] font-light mb-4 leading-relaxed">
                        {edition.description}
                      </p>
                    </div>
                    <div className="pt-space-md border-t border-outline-variant/20 flex items-center justify-between">
                      <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.18em]">
                        Mestra de Cerimónias
                      </span>
                      <span className="font-label-caps text-[10px] text-primary tracking-[0.16em]">
                        {edition.mc}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              9. PACOTES DE PATROCÍNIO (LUXURY SIDE-BY-SIDE)
             ========================================== */}
          <section
            id="patrocinios"
            className="w-full bg-surface px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              {/* Manifesto Intro Quote Callout */}
              <motion.div
                {...fadeUp}
                className="max-w-4xl mx-auto text-center mb-space-3xl"
              >
                <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 uppercase tracking-[0.28em] block mb-space-sm">
                  {EVENT_DATA.sponsorship.tag}
                </span>
                <blockquote className="font-headline-md text-title-editorial md:text-headline-md text-on-surface font-light italic leading-snug mb-space-md editorial-balance">
                  {EVENT_DATA.sponsorship.quote}
                </blockquote>
                <div className="w-16 h-px bg-primary/70 mx-auto" />
              </motion.div>

              {/* Side-by-Side Comparison: Leão vs Águia */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-xl items-stretch">
                {EVENT_DATA.sponsorship.tiers.map((tier, idx) => (
                  <motion.div
                    key={tier.id}
                    {...fadeUp}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.12,
                      ease: "easeOut",
                    }}
                    className={
                      tier.isMaster
                        ? "relative bg-surface-container-high border-2 border-primary p-space-xl flex flex-col justify-between shadow-2xl"
                        : "relative bg-surface-container border border-primary/40 p-space-xl flex flex-col justify-between shadow-xl"
                    }
                  >
                    {tier.badgeTop && (
                      <div className="absolute -top-3.5 right-6 px-3 py-0.5 bg-primary text-on-primary font-label-caps text-[9px] uppercase tracking-[0.24em] font-semibold shadow-md">
                        {tier.badgeTop}
                      </div>
                    )}

                    <div>
                      <div
                        className={`flex items-center justify-between pb-space-md mb-space-lg border-b ${
                          tier.isMaster
                            ? "border-primary/20"
                            : "border-outline-variant/30"
                        }`}
                      >
                        <div>
                          <span
                            className={`font-label-caps text-[10px] uppercase tracking-[0.24em] block ${
                              tier.isMaster ? "text-primary" : "text-outline"
                            }`}
                          >
                            {tier.categoryLabel}
                          </span>
                          <h3 className="font-headline-md text-headline-md text-on-surface font-light">
                            {tier.name}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span
                            className={`font-display-hero font-num-tabular text-headline-md block leading-tight ${
                              tier.isMaster
                                ? "text-primary font-normal"
                                : "text-on-surface font-light"
                            }`}
                          >
                            {tier.price}
                          </span>
                          <span className="font-label-caps text-[10px] text-outline uppercase tracking-[0.18em]">
                            {tier.currency}
                          </span>
                        </div>
                      </div>

                      <p className="font-body-sm text-body-sm text-[#cfc5b4] font-light mb-space-lg leading-relaxed">
                        {tier.description}
                      </p>

                      <ul className="space-y-space-sm mb-space-xl">
                        {tier.benefits.map((b) => (
                          <li
                            key={b.highlight}
                            className="flex items-start gap-space-sm font-body-sm text-body-sm text-on-surface font-light"
                          >
                            <span className="material-symbols-outlined text-primary text-base shrink-0 mt-0.5">
                              {tier.isMaster ? "verified" : "check_circle"}
                            </span>
                            <span>
                              <strong className="font-medium">
                                {b.highlight}
                              </strong>
                              {b.rest}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openSponsorshipModal(tier.id)}
                      className={
                        tier.isMaster
                          ? "w-full py-space-md bg-primary text-on-primary font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] font-semibold text-center hover:bg-primary-fixed transition-all duration-300 shadow-md"
                          : "w-full py-space-md border border-primary/50 text-on-surface font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] font-medium text-center hover:border-primary hover:bg-primary/5 transition-all duration-300"
                      }
                    >
                      {tier.ctaLabel}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              10. GALERIA DE IMPACTO & IMPRENSA
             ========================================== */}
          <section
            id="galeria"
            className="w-full bg-surface-container-lowest px-gutter md:px-margin-desktop py-space-3xl border-b border-outline-variant/30"
          >
            <div className="max-w-7xl mx-auto">
              <motion.div
                {...fadeUp}
                className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl pb-space-lg border-b border-outline-variant/30 gap-space-md"
              >
                <div>
                  <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 uppercase tracking-[0.28em] block mb-1">
                    {EVENT_DATA.gallery.tag}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-light">
                    {EVENT_DATA.gallery.title}
                  </h2>
                </div>

                {/* Official Media Badge */}
                <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs bg-surface-container border border-primary/30">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-label-caps text-[10px] text-on-surface uppercase tracking-[0.22em]">
                    {EVENT_DATA.gallery.mediaPartnerBadge}{" "}
                    <span className="text-primary font-semibold">
                      {EVENT_DATA.gallery.mediaPartnerName}
                    </span>
                  </span>
                </div>
              </motion.div>

              {/* Curated Luxury Masonry Layout: Black & White by default, color on hover */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-space-md">
                {/* Big Feature (Left 7 Cols) */}
                {heroGalleryItem && (
                  <motion.div
                    {...fadeUp}
                    className="md:col-span-7 bg-surface-container relative aspect-[16/11] overflow-hidden border border-outline-variant/30 group"
                  >
                    <img
                      src={heroGalleryItem.image}
                      alt={heroGalleryItem.alt}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-[#0e0e0f]/20 to-transparent opacity-90 pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.22em] block">
                        {heroGalleryItem.tag}
                      </span>
                      {heroGalleryItem.title && (
                        <p className="font-headline-sm text-title-editorial text-on-surface">
                          {heroGalleryItem.title}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Right Stack (5 Cols, 2 rows) */}
                <div className="md:col-span-5 flex flex-col gap-space-md justify-between">
                  {stackTopItem && (
                    <motion.div
                      {...fadeUp}
                      className="bg-surface-container relative aspect-[16/9] overflow-hidden border border-outline-variant/30 group flex-1"
                    >
                      <img
                        src={stackTopItem.image}
                        alt={stackTopItem.alt}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-85 pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="font-label-caps text-primary uppercase text-[9px] tracking-[0.2em] block">
                          {stackTopItem.tag}
                        </span>
                        {stackTopItem.title && (
                          <p className="font-headline-sm text-sm text-on-surface font-light mt-0.5">
                            {stackTopItem.title}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {stackBottomItem && (
                    <motion.div
                      {...fadeUp}
                      className="bg-surface-container relative aspect-[16/9] overflow-hidden border border-outline-variant/30 group flex-1"
                    >
                      <img
                        src={stackBottomItem.image}
                        alt={stackBottomItem.alt}
                        className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-transparent to-transparent opacity-85 pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="font-label-caps text-primary uppercase text-[9px] tracking-[0.2em] block">
                          {stackBottomItem.tag}
                        </span>
                        {stackBottomItem.title && (
                          <p className="font-headline-sm text-sm text-on-surface font-light mt-0.5">
                            {stackBottomItem.title}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Bottom Row 2 equal columns (6 Cols each) */}
                {bottomColItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    {...fadeUp}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: "easeOut",
                    }}
                    className="md:col-span-6 bg-surface-container relative aspect-[16/10] overflow-hidden border border-outline-variant/30 group"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 contrast-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0f] via-[#0e0e0f]/20 to-transparent opacity-90 pointer-events-none" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="font-label-caps text-primary uppercase text-[9px] tracking-[0.2em] block">
                        {item.tag}
                      </span>
                      {item.title && (
                        <p className="font-headline-sm text-sm text-on-surface font-light mt-0.5">
                          {item.title}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ==========================================
              11. CLOSING MANIFESTO CALL-TO-ACTION
             ========================================== */}
          <section className="relative w-full bg-surface px-gutter md:px-margin-desktop py-space-3xl overflow-hidden">
            {/* Faint Decorative Shield Background */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(223,192,122,0.06)_0%,transparent_70%)]" />
            <motion.div
              {...fadeUp}
              className="relative z-10 max-w-5xl mx-auto text-center"
            >
              <div className="w-12 h-12 mx-auto mb-space-lg flex items-center justify-center border border-primary/40 bg-surface-container rotate-45">
                <span className="material-symbols-outlined text-primary text-xl -rotate-45">
                  workspace_premium
                </span>
              </div>

              <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.3em] uppercase block mb-space-sm">
                {EVENT_DATA.closing.eyebrow}
              </span>

              <h2 className="font-display-hero text-headline-lg-mobile md:text-headline-lg text-on-surface mb-space-lg leading-[1.12] editorial-balance font-light">
                {EVENT_DATA.closing.titlePart1} <br className="hidden sm:inline" />
                <span className="italic font-light text-primary">
                  {EVENT_DATA.closing.titlePart2}
                </span>
              </h2>

              <p className="font-body-lg text-body-lg text-[#cfc5b4] max-w-2xl mx-auto font-light leading-relaxed mb-space-2xl editorial-balance">
                {EVENT_DATA.closing.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-space-md">
                <button
                  type="button"
                  onClick={() =>
                    openSponsorshipModal("Informações Gerais")
                  }
                  className="w-full sm:w-auto px-space-2xl py-space-md bg-primary text-on-primary font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] font-semibold hover:bg-primary-fixed transition-all duration-300 shadow-xl"
                >
                  {EVENT_DATA.closing.primaryCta}
                </button>
                <a
                  href={EVENT_DATA.meta.dossierPdfUrl}
                  download="Dossier_Patrocinio_EGV_2026_WarisanMS.pdf"
                  className="w-full sm:w-auto px-space-xl py-space-md border border-primary/40 text-on-surface hover:border-primary hover:bg-primary/5 font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-primary text-sm">
                    download
                  </span>
                  {EVENT_DATA.closing.secondaryCta}
                </a>
              </div>

              <div className="mt-space-2xl pt-space-lg border-t border-outline-variant/20 flex flex-wrap items-center justify-center gap-space-xl text-outline font-label-caps text-[10px] uppercase tracking-[0.2em]">
                {EVENT_DATA.closing.footerMeta.map((metaItem) => (
                  <span key={metaItem} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-primary" /> {metaItem}
                  </span>
                ))}
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      {/* ==========================================
          12. EDITORIAL FOOTER
         ========================================== */}
      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/30 text-on-surface">
        <div className="w-full px-gutter md:px-margin-desktop py-space-3xl">
          <div className="max-w-4xl mb-space-2xl">
            <p className="font-label-caps text-[10px] md:text-[11px] text-primary/85 tracking-[0.28em] uppercase mb-space-md">
              Encontro de Gigantes &amp; Visionários • Vol. IV
            </p>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-space-xl leading-tight font-light">
              O próximo capítulo de grandes conquistas pode ser escrito consigo.
            </h2>
            <div>
              <button
                type="button"
                onClick={() => openSponsorshipModal("Informações Gerais")}
                className="inline-flex items-center justify-center px-space-xl py-space-md bg-primary-container text-on-primary-container font-label-caps text-[0.6875rem] uppercase tracking-[0.22em] font-semibold hover:bg-primary transition-colors duration-300"
              >
                Falar com a Organização
              </button>
            </div>
          </div>

          <div className="pt-space-xl border-t border-outline-variant/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-space-lg">
            <div className="flex flex-wrap items-center gap-space-lg">
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em]">
                Canais Oficiais
              </span>
              <a
                href={EVENT_DATA.meta.socials.warisanInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-sm text-body-sm text-[#cfc5b4] hover:text-primary transition-colors duration-200"
              >
                {EVENT_DATA.meta.socials.warisanHandle}
              </a>
              <a
                href={EVENT_DATA.meta.socials.founderInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-sm text-body-sm text-[#cfc5b4] hover:text-primary transition-colors duration-200"
              >
                {EVENT_DATA.meta.socials.founderHandle}
              </a>
            </div>
            <p className="font-body-sm text-body-sm text-outline tracking-wide">
              © 2026 Warisan MS — Encontro de Gigantes &amp; Visionários. Todos
              os direitos reservados. Hotel Skyna, Luanda.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Sponsorship & Contact Modal */}
      <SponsorshipModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTier={selectedTier}
      />
    </>
  );
}
