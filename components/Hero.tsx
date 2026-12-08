import mobileSkyline from "@/assets/jakarta-720.webp";
import tabletSkyline from "@/assets/jakarta-1280.webp";
import desktopSkyline from "@/assets/jakarta-1920.webp";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { EVENT_DATE_LABEL, EVENT_YEAR } from "@/lib/event";

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-brand-charcoal text-white">
      <picture>
        <source media="(max-width: 640px)" srcSet={mobileSkyline.src} />
        <source media="(max-width: 1280px)" srcSet={tabletSkyline.src} />
        <img src={desktopSkyline.src} alt="" width={1920} height={1440} fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      </picture>
      <div className="hero-shade absolute inset-0 -z-10" />
      <div className="hero-intro mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 md:pb-20 md:pt-36">
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.17em] text-brand-gold-light">
          <span aria-hidden="true" className="h-px w-10 bg-brand-gold" /> First edition · Jakarta {EVENT_YEAR}
        </p>
        <h1 className="max-w-4xl text-[clamp(2.65rem,6.6vw,6.25rem)] font-semibold leading-[.98] tracking-[-.055em]">
          Indonesian Diaspora<br />Business Summit
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">Meet diaspora entrepreneurs, investors and business owners to explore trade and investment opportunities.</p>
        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <span className="flex items-center gap-2"><CalendarDays size={17} className="text-brand-gold" />{EVENT_DATE_LABEL}</span>
          <span className="flex items-center gap-2"><MapPin size={17} className="text-brand-gold" />The Ritz-Carlton Jakarta, Pacific Place</span>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a href="#packages" className="inline-flex items-center gap-3 rounded-full bg-brand-gold px-5 py-3 text-sm font-bold text-brand-charcoal hover:bg-brand-gold-light">View Ticket Options <ArrowRight size={16} /></a>
          <a href="#agenda" className="py-2 text-sm font-semibold underline decoration-brand-gold underline-offset-8">Explore Agenda</a>
        </div>
      </div>
    </section>
  );
}
