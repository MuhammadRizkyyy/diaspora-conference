"use client";

import { useEffect, useState } from "react";
import { EVENT_START_TIME } from "@/lib/event";

function getRemaining() {
  const diff = Math.max(0, EVENT_START_TIME - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const ZERO = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export default function Countdown() {
  const [remaining, setRemaining] = useState(ZERO);

  useEffect(() => {
    setRemaining(getRemaining());
    const id = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Min", value: remaining.minutes },
    { label: "Sec", value: remaining.seconds },
  ];

  return (
    <div className="border-b border-brand-gold/30 bg-brand-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <p className="text-sm font-semibold">Countdown to the summit</p>
        <div className="grid w-full grid-cols-4 sm:w-auto sm:gap-8">
          {units.map((unit) => (
            <div key={unit.label} className="border-l border-white/20 pl-3">
              <span className="block text-2xl font-medium tabular-nums text-brand-gold-light">{unit.value}</span>
              <span className="text-xs text-white/80">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
