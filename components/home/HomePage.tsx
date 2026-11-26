import Image from "next/image";
import Link from "next/link";
import { initialMenu } from "@/data/menu";
import { siteConfig } from "@/lib/site-config";

const foodHighlights = [
  {
    name: "Anatolian Shawarma",
    description:
      "Explore Meetpoint's shawarma selection, inspired by Turkish flavours.",
    image: "/images/home/shawarma.jpg",
    label: "A guest favourite",
  },
  {
    name: "Stone Oven Pizza",
    description:
      "Discover a selection of pizzas made for sharing and enjoying.",
    image: "/images/home/pizza.jpg",
    label: "Freshly prepared",
  },
  {
    name: "From the Grill",
    description:
      "Enjoy grilled selections inspired by Mediterranean and Turkish cuisine.",
    image: "/images/home/grilled-kebab.jpg",
    label: "Grill selection",
  },
  {
    name: "Turkish Breakfast",
    description: "Start the day with a breakfast experience at Meetpoint.",
    image: "/images/home/turkish-breakfast.jpg",
    label: "Breakfast",
  },
];

const categoryImages: Record<string, string> = {
  pizza: "/images/gallery/pizza.png",
  shawarma: "/images/gallery/from-the-grill.jpg",
  grill: "/images/gallery/grilled-kebab.jpg",
  breakfast: "/images/gallery/turkish-breakfast.jpg",
};

const galleryImages = [
  {
    src: "/images/home/restaurant-interior.jpg",
    alt: "Meetpoint restaurant interior",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/home/shawarma.jpg",
    alt: "Shawarma served at Meetpoint",
    className: "",
  },
  {
    src: "/images/home/turkish-tea.jpg",
    alt: "Turkish tea",
    className: "",
  },
  {
    src: "/images/home/pizza.jpg",
    alt: "Pizza selection",
    className: "",
  },
];

const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint, I would like to enquire about your food and services.",
)}`;

const deliveryUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint, I would like to place a delivery order.",
)}`;

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="section-heading">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
        {eyebrow}
      </span>

      <h2
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl leading-7 ${
            light ? "text-white/65" : "text-charcoal/65"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const menuCategories = initialMenu.categories
    .filter((category) => category.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 4);

  return (
    <main className="overflow-hidden">
      {/* 1. Hero */}
      <section className="relative isolate min-h-[650px] bg-charcoal text-white md:min-h-[760px]">
        <Image
          src="/images/home/hero-dining.jpg"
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
              flavours, satisfying meals and something for every occasion in
              Diani Beach.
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
              Pioneer Mall · Diani Beach, Kenya
            </p>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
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
            Whether you are stopping by for breakfast, meeting friends over a
            meal or looking for something delicious to enjoy at home, Meetpoint
            brings food and good company together in Diani Beach.
          </p>
        </div>
      </section>

      {/* 3. Food Highlights */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Something delicious"
              title="Discover our favourites."
              description="From Turkish-inspired favourites to pizzas and grilled selections, explore some of the food experiences waiting for you."
            />

            <Link
              href="/menu"
              className="shrink-0 text-sm font-bold text-orange transition hover:text-orange-dark"
            >
              View Full Menu →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {foodHighlights.map((food) => (
              <article key={food.name} className="group">
                <div className="relative overflow-hidden rounded-2xl bg-cream">
                  <Image
                    src={food.image}
                    alt={food.name}
                    width={600}
                    height={720}
                    className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-charcoal/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                    {food.label}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-charcoal">
                  {food.name}
                </h3>

                <p className="mt-2 text-sm leading-7 text-charcoal/65">
                  {food.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Menu Preview */}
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
                <div className="relative overflow-hidden">
                  <Image
                    src={
                      categoryImages[category.id] ??
                      "/images/home/hero-dining.jpg"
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

      {/* 5. Delivery */}
      <section className="bg-orange">
        <div className="container-site grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/home/shawarma.jpg"
              alt="Food prepared at Meetpoint Restaurant"
              width={900}
              height={700}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="max-w-xl text-white">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">
              Good food, delivered
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Your Meetpoint favourites, wherever you are.
            </h2>

            <p className="mt-5 leading-8 text-white/85">
              Enjoy Meetpoint's food from the comfort of your home. Explore our
              menu and contact the team to enquire about placing a delivery
              order.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="rounded-full bg-charcoal px-7 py-3.5 font-semibold text-white transition hover:bg-charcoal-soft"
              >
                Explore the Menu
              </Link>

              <a
                href={deliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white px-7 py-3.5 font-semibold text-white transition hover:bg-white hover:text-orange"
              >
                Enquire About Delivery
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. About */}
      <section className="section-padding bg-cream">
        <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <Image
              src="/images/home/restaurant-interior.jpg"
              alt="Meetpoint Restaurant dining space"
              width={900}
              height={1000}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />

            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-orange p-5 text-white shadow-xl sm:-right-5 sm:p-7">
              <p className="text-2xl font-bold">Meetpoint</p>
              <p className="mt-1 text-sm text-white/80">Diani Beach, Kenya</p>
            </div>
          </div>

          <div className="py-4 md:py-8">
            <SectionHeading
              eyebrow="A little about us"
              title="More than just a meal."
              description="Meetpoint is a dining destination in Diani Beach, bringing together Turkish-inspired and Mediterranean-style food in a welcoming setting."
            />

            <p className="mt-5 leading-8 text-charcoal/65">
              Whether you're joining us for a relaxed meal, sharing food with
              friends or discovering something new from our menu, we look
              forward to welcoming you.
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

      {/* 7. Gallery */}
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

          <div className="grid auto-rows-[190px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-3">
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

      {/* 8. Guest Reviews */}
      <section className="section-padding bg-charcoal text-white">
        <div className="container-site text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Guest experiences
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Your experience matters to us.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/65">
            Have you visited Meetpoint? Discover guest feedback on Google or
            share your own experience with the restaurant.
          </p>

          <a
            href={siteConfig.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-orange px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-dark"
          >
            Find Us on Google Maps
          </a>
        </div>
      </section>

      {/* 9. Location */}
      <section className="section-padding bg-cream">
        <div className="container-site grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading
              eyebrow="Come find us"
              title="Your next meal is closer than you think."
              description="Visit Meetpoint Restaurant at Pioneer Mall along Diani Beach Road and enjoy a meal with us."
            />

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-orange">
                  Our location
                </p>
                <p className="mt-2 font-semibold text-charcoal">
                  {siteConfig.location.address}
                  <br />
                  {siteConfig.location.area}, {siteConfig.location.country}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-orange">
                  Get in touch
                </p>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="mt-2 inline-block font-semibold text-charcoal transition hover:text-orange"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            <a
              href={siteConfig.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-charcoal px-7 py-3.5 text-sm font-bold text-white transition hover:bg-orange"
            >
              Get Directions
            </a>
          </div>

          <a
            href={siteConfig.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Meetpoint Restaurant location in Google Maps"
            className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#e6dfd2]"
          >
            <div className="text-center">
              <span className="text-5xl text-orange">⌖</span>
              <p className="mt-3 font-bold text-charcoal">
                Meetpoint Restaurant
              </p>
              <p className="mt-1 text-sm text-charcoal/60">
                Pioneer Mall, Diani Beach
              </p>
              <span className="mt-5 inline-block text-sm font-semibold text-orange group-hover:underline">
                Open Google Maps →
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="relative isolate overflow-hidden bg-charcoal py-20 text-white md:py-28">
        <Image
          src="/images/home/turkish-tea.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />

        <div className="absolute inset-0 bg-charcoal/75" />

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
      </section>
    </main>
  );
}
