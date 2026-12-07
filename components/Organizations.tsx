import Image, { type StaticImageData } from "next/image";
import organizerLogo from "@/assets/logos/idn-preneur-global-network.webp";
import partnerLogo from "@/assets/logos/idn-global.webp";

import apindoLogo from "@/assets/logos/apindo.webp";
import kadinLogo from "@/assets/logos/kadin-indonesia.webp";
import tradeMinistryLogo from "@/assets/logos/kementerian-perdagangan.webp";
import foreignMinistryLogo from "@/assets/logos/kementerian-luar-negeri.webp";

type Organization = { name: string; logo: StaticImageData; darkBackground?: boolean; blendBackground?: boolean };

const groups: { label: string; organizations: Organization[] }[] = [
  {
    label: "Organized by",
    organizations: [
      { name: "IDN-Preneur Global Network", logo: organizerLogo, darkBackground: true },
      { name: "IDN Global", logo: partnerLogo },
    ],
  },
  {
    label: "Partnership",
    organizations: [
      { name: "APINDO", logo: apindoLogo, blendBackground: true },
      { name: "KADIN Indonesia", logo: kadinLogo },
      { name: "Ministry of Trade", logo: tradeMinistryLogo, blendBackground: true },
      { name: "Ministry of Foreign Affairs", logo: foreignMinistryLogo },
    ],
  },
];

export default function Organizations() {
  return (
    <section id="organizations" aria-label="Summit organizations" className="border-b border-brand-khaki/30 bg-brand-cream text-brand-charcoal">
      <div className="mx-auto max-w-5xl divide-y divide-brand-khaki/30 px-5 py-4 sm:px-8 sm:py-14">
        {groups.filter(({ organizations }) => organizations.length > 0).map(({ label, organizations }) => (
          <div key={label} data-reveal className="py-6 text-center">
            <h2 className="mb-5 text-sm font-semibold text-brand-gold-dark">{label}</h2>
            <ul className="flex flex-wrap justify-center gap-y-5">
              {organizations.map(({ name, logo, darkBackground, blendBackground }) => (
                <li key={name} className="w-1/2 min-w-0 px-2 sm:w-1/3 md:w-1/4 lg:w-1/5">
                  <div className={`mx-auto grid h-24 w-full max-w-36 place-items-center rounded-md p-2 ${darkBackground ? "bg-brand-charcoal" : ""}`}>
                    <Image src={logo} alt="" width={logo.width} height={logo.height} loading="lazy" className={`h-20 w-full object-contain ${blendBackground ? "mix-blend-multiply" : ""}`} />
                  </div>
                  <p className="mt-2 text-sm font-medium">{name}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
