import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "../data/gallery-images";
import SectionHeading from "../shared/SectionHeading";

export default function GallerySection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="A glimpse of Meetpoint"
            title="Food, atmosphere and moments."
            description="Get a closer look at the dining experience and some of the food you can enjoy."
          />

          <Link
            href="/gallery"
            className="shrink-0 text-sm font-bold text-orange transition hover:text-orange-dark"
          >
            View Gallery →
          </Link>
        </div>

        <div className="grid auto-rows-[190px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-3 overflow-hidden rounded-xl">
          {galleryImages.map((image) => (
            <div
              key={image.src}
              className={`group relative overflow-hidden rounded-2xl bg-cream ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
