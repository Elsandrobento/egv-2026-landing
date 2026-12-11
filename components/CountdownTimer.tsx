"use client";

import React, { useState, useEffect } from "react";
import { EVENT_DATA } from "@/data/eventData";

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: "27",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const targetDate = new Date(EVENT_DATA.meta.targetDateISO).getTime();

    const update = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        setTimeLeft({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl bg-surface-container/60 border border-primary/20 backdrop-blur-md p-space-lg md:p-space-xl mb-space-2xl shadow-xl">
      <div className="flex items-center justify-between pb-space-md mb-space-lg border-b border-outline-variant/30">
        <span className="font-label-caps text-[10px] md:text-[11px] text-primary/85 uppercase tracking-[0.25em]">
          {EVENT_DATA.hero.countdownTitle}
        </span>
        <span className="font-metadata-num text-metadata-num text-on-surface-variant flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse"></span>
          {EVENT_DATA.hero.countdownBadge}
        </span>
      </div>

      <div
        className="grid grid-cols-4 gap-space-sm md:gap-space-lg text-center"
        id="countdown-timer"
      >
        <div className="flex flex-col items-center bg-surface-container-lowest/80 p-space-md border border-primary/10">
          <span
            className="font-display-hero font-num-tabular text-headline-md md:text-headline-lg text-primary font-normal"
            id="cd-days"
          >
            {timeLeft.days}
          </span>
          <span className="font-label-caps text-[9px] md:text-[10px] text-outline uppercase tracking-[0.24em] mt-1.5">
            Dias
          </span>
        </div>

        <div className="flex flex-col items-center bg-surface-container-lowest/80 p-space-md border border-primary/10">
          <span
            className="font-display-hero font-num-tabular text-headline-md md:text-headline-lg text-primary font-normal"
            id="cd-hours"
          >
            {timeLeft.hours}
          </span>
          <span className="font-label-caps text-[9px] md:text-[10px] text-outline uppercase tracking-[0.24em] mt-1.5">
            Horas
          </span>
        </div>

        <div className="flex flex-col items-center bg-surface-container-lowest/80 p-space-md border border-primary/10">
          <span
            className="font-display-hero font-num-tabular text-headline-md md:text-headline-lg text-primary font-normal"
            id="cd-minutes"
          >
            {timeLeft.minutes}
          </span>
          <span className="font-label-caps text-[9px] md:text-[10px] text-outline uppercase tracking-[0.24em] mt-1.5">
            Minutos
          </span>
        </div>

        <div className="flex flex-col items-center bg-surface-container-lowest/80 p-space-md border border-primary/10">
          <span
            className="font-display-hero font-num-tabular text-headline-md md:text-headline-lg text-primary font-normal"
            id="cd-seconds"
          >
            {timeLeft.seconds}
          </span>
          <span className="font-label-caps text-[9px] md:text-[10px] text-outline uppercase tracking-[0.24em] mt-1.5">
            Segundos
          </span>
        </div>
      </div>
    </div>
  );
}
