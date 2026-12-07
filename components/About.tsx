export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-brand-cream text-brand-charcoal">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:px-8 md:grid-cols-[1fr_2fr] md:gap-12 lg:py-16">
        <h2 id="about-title" className="text-3xl font-semibold tracking-tight lg:text-4xl">
          About the summit
        </h2>
        <div className="max-w-2xl">
          <ul className="list-disc space-y-2 pl-5 text-lg leading-relaxed marker:text-brand-gold sm:text-xl">
            <li data-reveal><strong>Meet</strong> Indonesian diaspora entrepreneurs and investors.</li>
            <li data-reveal><strong>Explore</strong> trade between Indonesia and overseas markets.</li>
            <li data-reveal><strong>Find</strong> potential partners through business matching and sector workshops.</li>
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-brand-charcoal/75">
            Organized by <strong>IDN-Preneur Global Network</strong> in partnership with <strong>IDN Global</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
