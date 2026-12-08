import Image from "next/image";
import { EVENT_DATE_WITH_WEEKDAY } from "@/lib/event";
import { Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logos/idn-global.webp";
import partnerLogo from "@/assets/logos/idn-preneur-global-network.webp";
import { SPONSORSHIP_WHATSAPP_URL } from "@/lib/utils";
import VenueMap from "./VenueMap";

export default function Footer() {
  return (
    <footer className="relative bg-brand-cream" id="contact">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <VenueMap />
        <div className="min-w-0 text-left">
          <h2 data-reveal className="text-4xl font-semibold tracking-tight text-brand-charcoal mb-4">Venue &amp; contact</h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-5">
            The Ritz-Carlton Jakarta, Pacific Place — SCBD, South Jakarta. {EVENT_DATE_WITH_WEEKDAY}.
          </p>
          <ul className="text-sm text-gray-600 space-y-3">
            <li data-reveal className="flex items-center gap-2">
              <MapPin aria-hidden="true" size={16} className="shrink-0 text-brand-gold-dark" /> Pacific Place, SCBD, South Jakarta
            </li>
            <li data-reveal className="flex items-center gap-2">
              <MessageCircle aria-hidden="true" size={16} className="shrink-0 text-brand-gold-dark" />
              <a className="hover:text-brand-gold-dark transition" href="https://wa.me/6281289823800" target="_blank" rel="noopener noreferrer">
                +62812 8982 3800 (Committee WhatsApp)
              </a>
            </li>
            <li data-reveal className="flex items-center gap-2">
              <MessageCircle aria-hidden="true" size={16} className="shrink-0 text-brand-gold-dark" />
              <a className="hover:text-brand-gold-dark transition" href={SPONSORSHIP_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                +62821 2288 4430 (Sponsorship WhatsApp)
              </a>
            </li>
            <li data-reveal className="flex items-center gap-2">
              <Mail aria-hidden="true" size={16} className="shrink-0 text-brand-gold-dark" />
              <a className="hover:text-brand-gold-dark transition" href="mailto:sekretariat@diasporaindonesia.org">
                sekretariat@diasporaindonesia.org
              </a>
            </li>
            <li data-reveal className="flex items-center gap-2">
              <Globe aria-hidden="true" size={16} className="shrink-0 text-brand-gold-dark" /> www.diasporaindonesia.org
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-brand-charcoal border-b-8 border-brand-gold text-center">
        <div className="max-w-4xl mx-auto px-6 py-14 flex flex-col items-center">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-wide text-white/70">
            <a className="hover:text-brand-gold transition" href="#home">Home</a>
            <a className="hover:text-brand-gold transition" href="#about">About</a>
            <a className="hover:text-brand-gold transition" href="#program">Program</a>
            <a className="hover:text-brand-gold transition" href="#agenda">Agenda</a>
            <a className="hover:text-brand-gold transition" href="#packages">Pricing</a>
            <a className="hover:text-brand-gold transition" href="#contact">Contact</a>
          </nav>

          <div className="w-full border-t border-white/10 mt-8 pt-10">
            <a className="flex items-center justify-center gap-2.5 text-white" href="#home">
              <Image src={logo} loading="lazy" alt="IDN Diaspora Business Summit" width={36} height={36} className="shrink-0" />
              <Image src={partnerLogo} loading="lazy" alt="" width={27} height={36} className="shrink-0" />
              <span className="leading-tight text-left font-black text-base tracking-tight">
                IDN Diaspora
                <br />
                Business Summit
              </span>
            </a>

            <p className="text-[11px] text-white/50 mt-6">
              &copy; 2026 IDN-Preneur Global Network &amp; IDN Global. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
