import { Handshake, MessagesSquare, Utensils } from "lucide-react";

export default function Program() {
  return (
    <section id="program" className="mx-auto max-w-7xl px-5 py-16 text-brand-charcoal sm:px-8 lg:py-24">
      <h2 data-reveal className="mb-9 text-4xl font-semibold tracking-tight sm:text-5xl">Program highlights</h2>
      <div className="grid gap-5 md:grid-cols-[1.1fr_1fr]">
        <article data-reveal className="flex flex-col justify-between gap-10 rounded-lg bg-brand-charcoal p-8 text-white md:row-span-2 md:p-10">
          <Handshake size={48} strokeWidth={1.3} className="text-brand-gold" />
          <div><h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">Business Matching</h3>
          <p className="mt-3 max-w-md leading-relaxed text-white/80">Meet investors and fellow entrepreneurs to discuss potential partnerships across markets.</p></div>
        </article>
        <article data-reveal className="rounded-lg bg-brand-cream p-7">
          <MessagesSquare className="mb-3 text-brand-gold-dark" /><h3 className="text-2xl font-semibold">Business dialogue</h3>
          <p className="mt-2 leading-relaxed">Explore export channels, market access and opportunities in the creative economy.</p>
        </article>
        <article data-reveal className="rounded-lg bg-brand-cream p-7">
          <Utensils className="mb-3 text-brand-gold-dark" /><h3 className="text-2xl font-semibold">Gala dinner</h3>
          <p className="mt-2 leading-relaxed">Continue the day’s conversations over dinner and live performances.</p>
        </article>
      </div>
    </section>
  );
}
