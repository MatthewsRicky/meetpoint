import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[650px] bg-charcoal text-white md:min-h-[760px]">
      <Image
        src="/images/gallery/hero-dining.png"
        alt="Dining experience at Meetpoint Restaurant"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/65 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

      <div className="container-site relative flex min-h-[650px] items-center py-24 md:min-h-[760px]">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange">
            <span className="h-px w-9 bg-orange" />
            Turkish & Mediterranean Dining
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Good food.
            <br />
            Great moments.
            <br />
            <span className="text-orange">Meetpoint.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Discover a welcoming dining experience with Turkish-inspired
            flavours, satisfying meals and something for every occasion in Diani
            Beach.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-orange px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-dark"
            >
              Explore Our Menu
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/50 px-8 py-4 text-sm font-bold text-white transition hover:border-orange hover:text-orange"
            >
              Find Meetpoint
            </Link>
          </div>

          <p className="mt-10 text-sm text-white/60">
            {siteConfig.location.address} · {siteConfig.location.area}
          </p>
        </div>
      </div>
    </section>
  );
}
