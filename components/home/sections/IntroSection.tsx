export default function IntroSection() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="container-site grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Welcome to Meetpoint
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
            A place to meet, eat and enjoy.
          </h2>
        </div>

        <p className="max-w-2xl leading-8 text-charcoal/70">
          Whether you are stopping by for breakfast, meeting friends over a meal
          or looking for something delicious to enjoy at home, Meetpoint brings
          food and good company together in Diani Beach.
        </p>
      </div>
    </section>
  );
}
