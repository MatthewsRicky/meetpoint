import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const mapEmbedUrl =
  "https://www.google.com/maps?q=Meetpoint+Restaurant,+Pioneer+Mall,+Diani+Beach+Road,+Diani+Beach,+Kenya&output=embed";

export default function LocationSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          {/* Location details */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
              Find your way to us
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-charcoal sm:text-5xl">
              Your next great meal is closer than you think.
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-charcoal/65">
              Visit Meetpoint Restaurant at Pioneer Mall, along Diani Beach
              Road. We look forward to welcoming you.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-orange/10 text-orange">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-charcoal">Our Location</h3>
                  <p className="mt-1 text-sm leading-6 text-charcoal/60">
                    {siteConfig.location.address}
                    <br />
                    {siteConfig.location.area}, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-orange/10 text-orange">
                  <Phone size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-charcoal">Call Us</h3>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="mt-1 inline-block text-sm text-charcoal/60 transition hover:text-orange"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>
            </div>

            <Link
              href={siteConfig.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-charcoal px-7 py-4 text-sm font-semibold text-white transition hover:bg-orange"
            >
              Get Directions
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Google Maps */}
          <div className="relative">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-orange" />

            <div className="relative overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-xl">
              <iframe
                title="Meetpoint Restaurant location on Google Maps"
                src={mapEmbedUrl}
                width="100%"
                height="480"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
