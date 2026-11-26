import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/pages/PageHero";
import { galleryImages } from "@/components/home/data/gallery-images";

export const metadata: Metadata = {
  title: "Gallery | Meetpoint Restaurant Diani",
  description:
    "Explore food, dining and restaurant photography from Meetpoint Restaurant in Diani Beach.",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="A closer look"
        title="A taste of the Meetpoint experience."
        description="Explore a selection of food, dining and restaurant imagery. Get a glimpse of what awaits you at Meetpoint."
        image="/images/gallery/location.png"
        imageAlt="Dining at Meetpoint Restaurant"
      />

      <section className="section-padding bg-cream">
        <div className="container-site">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
                The gallery
              </span>
              <h2 className="mt-3 text-3xl font-bold text-charcoal sm:text-4xl">
                Food, atmosphere and more.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-charcoal/60">
              A visual introduction to the flavours and setting of Meetpoint.
            </p>
          </div>

          <div className="grid auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-5 md:grid-cols-3">
            {galleryImages.map((image, index) => (
              <div
                key={image.src}
                className={`group relative overflow-hidden rounded-xl bg-charcoal/10 ${
                  index === 0
                    ? "col-span-2 row-span-2"
                    : index === 3
                      ? "col-span-2 md:col-span-1"
                      : ""
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-charcoal px-7 py-10 text-center text-white sm:px-12 sm:py-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Experience it yourself
            </span>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
              Pictures are just the beginning.
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-white/60">
              Visit Meetpoint and discover the experience beyond the gallery.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-orange px-7 py-3.5 font-semibold text-white transition hover:bg-orange-dark"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
