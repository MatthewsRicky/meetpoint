import Image from "next/image";
import Link from "next/link";
import { initialMenu } from "@/data/menu";
import { categoryImages } from "../data/category-images";
import SectionHeading from "../shared/SectionHeading";

export default function MenuPreviewSection() {
  const menuCategories = initialMenu.categories
    .filter((category) => category.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 4);

  return (
    <section className="section-padding bg-charcoal text-white">
      <div className="container-site">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Explore the menu"
            title="Find something you'll love."
            description="Take a look through our menu and discover the different meals, drinks and treats available at Meetpoint."
            light
          />

          <Link
            href="/menu"
            className="shrink-0 text-sm font-bold text-orange transition hover:text-white"
          >
            Browse Everything →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {menuCategories.map((category) => (
            <Link
              key={category.id}
              href="/menu"
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-orange/60"
            >
              <div className="relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Image
                  src={
                    categoryImages[category.id] ??
                    "/images/gallery/fromtheocean.png"
                  }
                  alt={category.name}
                  width={600}
                  height={420}
                  className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-bold">{category.name}</h3>

                  {category.description && (
                    <p className="mt-1 text-sm text-white/55">
                      {category.description}
                    </p>
                  )}
                </div>

                <span className="text-xl text-orange transition group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
