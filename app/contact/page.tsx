import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/pages/PageHero";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Meetpoint Restaurant | Diani Beach",
  description:
    "Find Meetpoint Restaurant at Pioneer Mall, Diani Beach Road. Get directions or contact the restaurant.",
};

const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint! I'd like to make an enquiry.",
)}`;

const contactOptions = [
  {
    title: "Visit Us",
    description: `${siteConfig.location.address}, ${siteConfig.location.area}, Kenya`,
    action: "Get Directions",
    href: siteConfig.location.mapsUrl,
    icon: MapPin,
    external: true,
  },
  {
    title: "Call Us",
    description: siteConfig.contact.phone,
    action: "Call Meetpoint",
    href: `tel:${siteConfig.contact.phone}`,
    icon: Phone,
    external: false,
  },
  {
    title: "WhatsApp",
    description: "Have a question? Start a conversation with our team.",
    action: "Chat on WhatsApp",
    href: whatsappUrl,
    icon: MessageCircle,
    external: true,
  },
];

const mapEmbedUrl =
  "https://www.google.com/maps?q=Meetpoint+Restaurant,+Pioneer+Mall,+Diani+Beach+Road,+Diani+Beach,+Kenya&output=embed";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in touch"
        title="We'd love to hear from you."
        description="Planning a visit, making an enquiry or looking for directions? Get in touch with Meetpoint Restaurant."
        image="/images/gallery/location.png"
        imageAlt="Meetpoint Restaurant"
      />

      <section className="section-padding bg-cream">
        <div className="container-site">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Contact information
            </span>

            <h2 className="mt-4 text-3xl font-bold text-charcoal sm:text-4xl">
              Let's make it easy to connect.
            </h2>

            <p className="mt-4 leading-8 text-charcoal/60">
              Whether you need directions, want to ask about the menu or have
              another enquiry, choose the most convenient way to reach us.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {contactOptions.map((option) => {
              const Icon = option.icon;

              return (
                <article
                  key={option.title}
                  className="flex flex-col rounded-2xl border border-charcoal/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-orange/10 text-orange">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-charcoal">
                    {option.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-7 text-charcoal/60">
                    {option.description}
                  </p>

                  <a
                    href={option.href}
                    target={option.external ? "_blank" : undefined}
                    rel={option.external ? "noopener noreferrer" : undefined}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-orange transition hover:text-orange-dark"
                  >
                    {option.action}
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-charcoal">
        <div className="container-site grid gap-10 py-16 md:grid-cols-[0.7fr_1.3fr] md:items-center md:py-20">
          <div className="text-white">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Find Meetpoint
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Make your way to us.
            </h2>

            <p className="mt-5 leading-8 text-white/60">
              Find us at Pioneer Mall along Diani Beach Road. Use the map to
              explore our location and plan your visit.
            </p>

            <Link
              href={siteConfig.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange px-7 py-4 font-semibold text-white transition hover:bg-orange-dark"
            >
              Open Google Maps
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white">
            <iframe
              title="Meetpoint Restaurant location on Google Maps"
              src={mapEmbedUrl}
              width="100%"
              height="430"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-orange text-white">
        <div className="container-site flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Have something in mind?
            </h2>
            <p className="mt-3 leading-7 text-white/85">
              Get in touch with the Meetpoint team on WhatsApp.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-charcoal px-7 py-4 font-semibold text-white transition hover:bg-charcoal-soft"
          >
            <MessageCircle size={20} />
            Send an Enquiry
          </a>
        </div>
      </section>
    </main>
  );
}
