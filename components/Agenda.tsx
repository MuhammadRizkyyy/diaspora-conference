import { EVENT_DATE_WITH_WEEKDAY } from "@/lib/event";

const PHASES = [
  {
    title: "The Summit",
    time: "08.30 – 17.30",


    sessions: [
      {
        time: "08.30 – 09.10",

        title: "Registration & Welcome Coffee",
        desc: "Delegate check-in and morning networking. All delegates to be seated by 09.15.",
      },
      {
        time: "09.20 – 10.25",

        title: "Opening Ceremony",
        desc: "Welcome remarks and an introduction to the summit program.",
      },
      {
        time: "10.25 – 11.50",

        title: "Power Introduction & “Why IDN-Preneur Global Network, Why Now”",
        desc: "An introduction to the diaspora network, followed by a moderated discussion and open Q&A.",
      },
      {
        time: "11.50 – 13.10",

        title: "Networking Lunch & Special Address",
        desc: "Meet fellow delegates over lunch and explore opportunities in infrastructure and regional development.",
      },
      {
        time: "13.10 – 15.00",

        title: "Strategic Dialogue on Trade and Investment",
        desc: "A discussion of export channels, market access and the creative economy.",
      },
      {
        time: "15.15 – 17.30",

        title: "Collaboration Workshops & Commitment Session",
        desc: "Sector-based workshops, report and alignment, 30-day action commitments, and closing remarks.",
      },
    ],
  },
  {
    title: "Business Gala Dinner",
    time: "“Dine & Align” · 18.00 – 21.30",


    sessions: [
      {
        time: "18.00 – 19.30",

        title: "Cocktail Reception & Welcome",
        desc: "Welcome reception and a traditional dance performance to open the evening.",
      },
      {
        time: "19.30 – 21.30",

        title: "Dinner & Entertainment",
        desc: "Seated dinner accompanied by live performances.",
      },
    ],
  },
];

export default function Agenda() {
  return (
    <section id="agenda" className="bg-brand-cream text-brand-charcoal">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="text-sm font-semibold text-brand-gold-dark">{EVENT_DATE_WITH_WEEKDAY} · WIB</p>
        <h2 data-reveal className="mb-10 mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Summit agenda</h2>
        {PHASES.map((phase) => (
          <div key={phase.title} className="grid gap-5 border-t border-brand-khaki/50 py-7 lg:grid-cols-[1fr_2fr]">
            <div><h3 data-reveal className="text-2xl font-semibold">{phase.title}</h3><p className="mt-1 text-sm">{phase.time}</p></div>
            <ol className="divide-y divide-brand-khaki/30">
              {phase.sessions.map((session) => (
                <li data-reveal key={session.title} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[8rem_1fr]">
                  <span className="text-sm font-semibold tabular-nums text-brand-gold-dark">{session.time}</span>
                  <div><h4 className="font-bold">{session.title}</h4><p className="mt-1 text-sm leading-relaxed">{session.desc}</p></div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
