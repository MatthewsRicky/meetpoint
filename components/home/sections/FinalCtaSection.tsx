import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion/Reveal";

const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint, I would like to enquire about your food and services.",
)}`;

export default function FinalCtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal py-20 text-white md:py-28">
      <Reveal>
        <Image
          src="/images/gallery/turkish-tea.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-60"
        />
      </Reveal>

      <div className="absolute inset-0 bg-charcoal/75" />

      <Reveal>
        <div className="container-site relative text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Your table is waiting
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Make your next meal a Meetpoint moment.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/65">
            Visit us in Diani Beach, explore the menu or get in touch with our
            team today.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-orange px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-dark"
            >
              Explore Our Menu
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-8 py-4 text-sm font-bold text-white transition hover:border-orange hover:text-orange"
            >
              Contact Meetpoint
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
