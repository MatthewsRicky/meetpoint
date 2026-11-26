import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/pages/PageHero";

export const metadata: Metadata = {
  title: "About Meetpoint Restaurant | Diani Beach",
  description:
    "Get to know Meetpoint Restaurant in Diani Beach and discover its Turkish and Mediterranean-inspired dining experience.",
};

const experiences = [
  {
    number: "01",
    title: "Turkish-inspired flavours",
    description:
      "Explore a selection of dishes inspired by Turkish cuisine and its rich food traditions.",
  },
  {
    number: "02",
    title: "Something for everyone",
    description:
      "From pizza and shawarma to grilled selections and breakfast, discover a varied menu.",
  },
  {
    number: "03",
    title: "A place to come together",
    description: "Enjoy good food and make time for the people who matter.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="A little about us"
        title="Good food brings people together."
        description="Discover Meetpoint Restaurant, a dining destination in Diani Beach offering Turkish and Mediterranean-inspired food."
        image="/images/gallery/location.png"
        imageAlt="Meetpoint Restaurant dining space"
      />

      <section className="section-padding bg-cream">
        <div className="container-site grid items-center gap-12 md:grid-cols-2">
          <div className="relative min-h-[380px] overflow-hidden rounded-2xl">
            <Image
              src="/images/gallery/Screenshot 2026-11-26 172331.png"
              alt="A breakfast selection"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Welcome to Meetpoint
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
              A dining experience worth sharing.
            </h2>

            <p className="mt-5 leading-8 text-charcoal/65">
              Meetpoint brings together a selection of Turkish and
              Mediterranean-inspired dishes in the heart of Diani Beach. Whether
              you are stopping by for breakfast, enjoying a meal with friends or
              exploring something new, there is plenty to discover on the menu.
            </p>

            <p className="mt-4 leading-8 text-charcoal/65">
              From shawarma and pizza to grilled dishes and refreshing drinks,
              explore the menu and find something to enjoy.
            </p>

            <Link
              href="/menu"
              className="mt-8 inline-flex rounded-full bg-orange px-7 py-3.5 font-semibold text-white transition hover:bg-orange-dark"
            >
              Explore Our Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-charcoal text-white">
        <div className="container-site">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              The Meetpoint experience
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              More than just a meal.
            </h2>

            <p className="mt-4 leading-8 text-white/60">
              Discover different flavours, enjoy a relaxed meal and make
              Meetpoint part of your time in Diani.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {experiences.map((item) => (
              <article
                key={item.number}
                className="border-t border-white/15 pt-6"
              >
                <span className="text-sm font-bold text-orange">
                  {item.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/60">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-orange">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Come hungry. Leave happy.
            </h2>
            <p className="mt-3 leading-7 text-white/85">
              Take a look at the menu and plan your next visit.
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-charcoal px-7 py-4 font-semibold text-white transition hover:bg-charcoal-soft"
          >
            Find Meetpoint
          </Link>
        </div>
      </section>
    </main>
  );
}
