import Image from "next/image";
import Link from "next/link";
import SectionHeading from "../shared/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export default function AboutSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <Reveal>
            <Image
              src="/images/gallery/interior3.png"
              alt="Meetpoint Restaurant dining space"
              width={900}
              height={1000}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </Reveal>

          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-orange p-5 text-white shadow-xl sm:-right-5 sm:p-7">
            <p className="text-2xl font-bold">Meetpoint</p>
            <p className="mt-1 text-sm text-white/80">Diani Beach, Kenya</p>
          </div>
        </div>

        <div className="py-4 md:py-8">
          <Reveal>
            <SectionHeading
              eyebrow="A little about us"
              title="More than just a meal."
              description="Meetpoint is a dining destination in Diani Beach, bringing together Turkish-inspired and Mediterranean-style food in a welcoming setting."
            />
          </Reveal>

          <p className="mt-5 leading-8 text-charcoal/65">
            Whether you're joining us for a relaxed meal, sharing food with
            friends or discovering something new from our menu, we look forward
            to welcoming you.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex rounded-full bg-charcoal px-7 py-3.5 text-sm font-bold text-white transition hover:bg-orange"
          >
            Discover Meetpoint
          </Link>
        </div>
      </div>
    </section>
  );
}
