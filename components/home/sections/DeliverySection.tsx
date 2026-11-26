import { Bike } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion/Reveal";

const deliveryUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint, I would like to enquire about placing a delivery order.",
)}`;

export default function DeliverySection() {
  return (
    <section className="bg-orange">
      <div className="container-site grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        {/* Delivery Icon */}
        <div className="flex min-h-[320px] items-center justify-center rounded-2xl bg-green/40">
          <div className="flex h-56 w-56 items-center justify-center rounded-full bg-charcoal shadow-2xl">
            <Bike
              size={112}
              strokeWidth={1.25}
              className="text-orange"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Content */}

        <div className="max-w-xl text-white">
          <Reveal>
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
          </Reveal>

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
  );
}
