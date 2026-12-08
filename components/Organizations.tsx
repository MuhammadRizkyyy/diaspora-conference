import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import organizerLogo from "@/assets/logos/idn-preneur-global-network.webp";
import idnGlobalLogo from "@/assets/logos/idn-global.webp";
import apindoLogo from "@/assets/logos/apindo.webp";
import kadinLogo from "@/assets/logos/kadin-indonesia.webp";
import tradeMinistryLogo from "@/assets/logos/kementerian-perdagangan.webp";
import foreignMinistryLogo from "@/assets/logos/kementerian-luar-negeri.webp";
import { SPONSORSHIP_WHATSAPP_URL } from "@/lib/utils";

type Organization = {
  name: string;
  logo: StaticImageData;
  imageClass?: string;
};

const organizers: Organization[] = [
  { name: "IDN-Preneur Global Network", logo: organizerLogo },
  { name: "IDN Global", logo: idnGlobalLogo },
];

const partners: Organization[] = [
  { name: "APINDO", logo: apindoLogo, imageClass: "scale-125 mix-blend-multiply" },
  { name: "KADIN Indonesia", logo: kadinLogo },
  { name: "Ministry of Trade", logo: tradeMinistryLogo, imageClass: "scale-[1.45] mix-blend-multiply" },
  { name: "Ministry of Foreign Affairs", logo: foreignMinistryLogo },
];

const sponsors: Organization[] = [];

function LogoGrid({ organizations }: { organizations: Organization[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-7 lg:grid-cols-4">
      {organizations.map(({ name, logo, imageClass = "" }) => (
        <li key={name} data-reveal className="min-w-0 text-center">
          <div className="flex h-24 items-center justify-center overflow-hidden sm:h-28">
            <Image src={logo} alt="" loading="lazy"
              className={`h-16 w-full max-w-28 object-contain sm:h-20 ${imageClass}`} />
          </div>
          <p className="mx-auto max-w-36 text-balance text-sm font-medium leading-snug">{name}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Organizations() {
  return (
    <section id="organizations" aria-labelledby="organizations-title" className="border-b-2 border-brand-khaki/50 bg-white text-brand-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <h2 data-reveal id="organizations-title" className="mb-7 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:mb-10">
          Organizers &amp; partners
        </h2>
        <div className="grid overflow-hidden rounded-xl border border-brand-khaki/35 md:grid-cols-[minmax(245px,0.8fr)_2fr]">
          <div className="bg-brand-charcoal px-6 py-7 text-white lg:p-9">
            <h3 data-reveal className="border-b border-brand-gold/60 pb-4 text-2xl font-semibold tracking-tight text-brand-cream">Organized by</h3>
            <ul className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-1">
              {organizers.map(({ name, logo }) => (
                <li key={name} data-reveal className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-4">
                  <Image src={logo} alt="" loading="lazy" className="size-16 shrink-0 object-contain" />
                  <p className="max-w-44 text-balance text-sm font-semibold leading-snug">{name}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 bg-brand-cream">
            <div className="px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
              <h3 data-reveal className="mb-5 border-b border-brand-khaki/40 pb-4 text-2xl font-semibold tracking-tight">Partnership</h3>
              <LogoGrid organizations={partners} />
            </div>
            <div className="border-t border-brand-khaki/35 px-5 py-5 sm:px-8 lg:px-10">
              <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
                <h3 data-reveal className="text-lg font-semibold tracking-tight">Sponsorship</h3>
                <a href={SPONSORSHIP_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-gold-dark underline decoration-brand-khaki/60 underline-offset-4 hover:decoration-current">
                  Enquire via WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              {sponsors.length > 0 && <LogoGrid organizations={sponsors} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
