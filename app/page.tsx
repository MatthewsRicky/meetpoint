import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-charcoal text-white">
          <div className="container-site grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative z-10 max-w-2xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-orange">
                <span className="h-px w-9 bg-orange" />
                Turkish & Mediterranean dining
              </p>

              <h1 className="text-balance text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Good food.
                <br />
                Great company.
                <br />
                <span className="text-orange">Meetpoint.</span>
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-white/65 sm:text-lg">
                Discover a welcoming dining experience in Diani Beach, bringing
                together delicious food, good company and memorable moments.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className="bg-orange px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-orange-dark"
                >
                  Explore Our Menu
                </Link>

                <a
                  href={siteConfig.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/25 px-7 py-4 text-sm font-bold text-white transition-colors hover:border-orange hover:text-orange"
                >
                  Find Us
                </a>
              </div>

              <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-xs font-medium uppercase tracking-wider text-white/50">
                <span>Diani Beach</span>
                <span>Turkish Cuisine</span>
                <span>Mediterranean Flavours</span>
              </div>
            </div>

            <div className="relative hidden min-h-[430px] lg:block">
              <div className="absolute inset-8 border border-orange/40" />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal-soft">
                <div className="text-center">
                  <span className="text-8xl font-black tracking-tighter text-orange/20">
                    M.
                  </span>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                    A taste of Meetpoint
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 h-24 w-24 bg-orange" />
            </div>
          </div>

          <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/5" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/5" />
        </section>

        <section className="bg-cream py-20">
          <div className="container-site grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange">
                Your place in Diani
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight text-charcoal sm:text-5xl">
                More than a meal.
                <br />A place to meet.
              </h2>
            </div>

            <div>
              <p className="text-base leading-8 text-charcoal/70">
                Whether you're stopping by for a meal, meeting friends or
                exploring something new, Meetpoint brings food and hospitality
                together in one welcoming space.
              </p>

              <Link
                href="/about"
                className="mt-7 inline-flex border-b-2 border-orange pb-2 text-sm font-bold text-charcoal transition-colors hover:text-orange"
              >
                Discover Meetpoint →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
