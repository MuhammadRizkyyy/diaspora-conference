export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-brand-cream text-brand-charcoal">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:px-8 md:grid-cols-[1fr_2fr] md:gap-12 lg:py-16">
        <h2 id="about-title" className="text-3xl font-semibold tracking-tight lg:text-4xl">
          About the summit
        </h2>
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed sm:text-xl">
            Indonesian diaspora entrepreneurs, business owners and investors meet in Jakarta to discuss
            trade between Indonesia and overseas markets. Delegates can meet potential partners through
            business matching and work together in sector workshops.
          </p>
          <p className="mt-5 border-l-2 border-brand-gold pl-4 text-sm leading-relaxed">
            Organized by <strong>IDN-Preneur Global Network</strong> in partnership with <strong>IDN Global</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
