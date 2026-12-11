"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EVENT_DATA, SponsorshipTierId } from "@/data/eventData";

interface SponsorshipModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTier: SponsorshipTierId;
}

const TIER_OPTIONS: SponsorshipTierId[] = [
  "Cota Leão — 30.000.000 Kz",
  "Cota Águia — 18.000.000 Kz",
  "Informações Gerais",
];

export default function SponsorshipModal({
  isOpen,
  onClose,
  initialTier,
}: SponsorshipModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTier, setSelectedTier] =
    useState<SponsorshipTierId>(initialTier);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setSelectedTier(initialTier);
  }, [initialTier, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      `*SOLICITAÇÃO OFICIAL DE PATROCÍNIO / CONTACTO — EGV 2026*`,
      `-----------------------------------------`,
      `*Cota de Interesse:* ${selectedTier}`,
      `*Nome:* ${name.trim()}`,
      `*Empresa / Instituição:* ${company.trim()}`,
      `*Cargo:* ${role.trim()}`,
      `*E-mail:* ${email.trim()}`,
      `*Telefone / WhatsApp:* ${phone.trim()}`,
      notes.trim() ? `*Mensagem Adicional:* ${notes.trim()}` : "",
      `-----------------------------------------`,
      `_Enviado através do Portal Oficial Encontro de Gigantes & Visionários Vol. IV (Hotel Skyna, 19 Dez 2026)_`,
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${
      EVENT_DATA.meta.whatsappNumber
    }?text=${encodeURIComponent(lines.join("\n"))}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-sponsorship-title"
        >
          {/* Obsidian Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0e0e0f]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-10 w-full max-w-2xl bg-surface-container-lowest border border-primary/40 shadow-2xl overflow-hidden my-auto"
          >
            {/* Top Decorative Gold Accent Line */}
            <div className="h-1 w-full bg-gradient-to-r from-primary/20 via-primary to-primary/20" />

            <div className="p-space-lg md:p-space-xl">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-space-md mb-space-lg border-b border-outline-variant/30">
                <div>
                  <span className="font-label-caps text-[10px] text-primary uppercase tracking-[0.26em] block mb-1">
                    Chancelaria Executiva • Warisan MS
                  </span>
                  <h3
                    id="modal-sponsorship-title"
                    className="font-headline-md text-headline-sm md:text-headline-md text-on-surface font-light"
                  >
                    Acreditação de Patrocínio & Contacto
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar modal"
                  className="w-9 h-9 border border-outline-variant/40 bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-lg">
                    close
                  </span>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-space-md">
                {/* Cota Selector */}
                <div>
                  <label
                    htmlFor="tier-select"
                    className="block font-label-caps text-[10px] text-primary uppercase tracking-[0.22em] mb-2"
                  >
                    Cota de Interesse *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {TIER_OPTIONS.map((tier) => {
                      const active = selectedTier === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          className={`p-3 text-left border transition-all ${
                            active
                              ? "bg-primary/15 border-primary text-on-surface"
                              : "bg-surface-container border-outline-variant/30 text-on-surface-variant hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="w-2 h-2 bg-primary inline-block" />
                            {active && (
                              <span className="material-symbols-outlined text-primary text-sm">
                                verified
                              </span>
                            )}
                          </div>
                          <span className="font-label-caps text-[10px] uppercase tracking-[0.14em] block leading-snug">
                            {tier}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div>
                    <label
                      htmlFor="sp-name"
                      className="block font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1.5"
                    >
                      Nome Completo *
                    </label>
                    <input
                      id="sp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Dr. João Manuel"
                      className="w-full bg-surface-container border border-outline-variant/40 px-3.5 py-2.5 text-on-surface font-body-sm text-sm placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sp-company"
                      className="block font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1.5"
                    >
                      Empresa / Instituição *
                    </label>
                    <input
                      id="sp-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex: Banco / Grupo Empresarial"
                      className="w-full bg-surface-container border border-outline-variant/40 px-3.5 py-2.5 text-on-surface font-body-sm text-sm placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sp-role"
                      className="block font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1.5"
                    >
                      Cargo Executivo *
                    </label>
                    <input
                      id="sp-role"
                      type="text"
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Ex: PCA / Director de Marketing"
                      className="w-full bg-surface-container border border-outline-variant/40 px-3.5 py-2.5 text-on-surface font-body-sm text-sm placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sp-phone"
                      className="block font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1.5"
                    >
                      Telefone / WhatsApp *
                    </label>
                    <input
                      id="sp-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex: +244 923 000 000"
                      className="w-full bg-surface-container border border-outline-variant/40 px-3.5 py-2.5 text-on-surface font-body-sm text-sm placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sp-email"
                    className="block font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1.5"
                  >
                    E-mail Corporativo *
                  </label>
                  <input
                    id="sp-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="executivo@empresa.co.ao"
                    className="w-full bg-surface-container border border-outline-variant/40 px-3.5 py-2.5 text-on-surface font-body-sm text-sm placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sp-notes"
                    className="block font-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1.5"
                  >
                    Notas Protocolares (Opcional)
                  </label>
                  <textarea
                    id="sp-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Indique disponibilidade para reunião presencial ou requisitos específicos de ativação..."
                    className="w-full bg-surface-container border border-outline-variant/40 px-3.5 py-2 text-on-surface font-body-sm text-sm placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                {/* Submit & Footer Note */}
                <div className="pt-space-sm flex flex-col sm:flex-row items-center justify-between gap-space-md border-t border-outline-variant/30">
                  <div className="text-left">
                    <span className="font-label-caps text-[9px] text-outline uppercase tracking-[0.2em] block">
                      Atendimento Direto Warisan MS
                    </span>
                    <span className="font-metadata-num text-xs text-primary">
                      {EVENT_DATA.meta.phoneDisplay}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-space-xl py-space-md bg-primary text-on-primary font-label-caps text-[0.6875rem] uppercase tracking-[0.24em] font-semibold hover:bg-primary-fixed transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Enviar Credencial via WhatsApp</span>
                    <span className="material-symbols-outlined text-base">
                      arrow_outward
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
