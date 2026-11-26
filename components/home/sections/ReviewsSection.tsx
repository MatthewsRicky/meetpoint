import { siteConfig } from "@/lib/site-config";
import SectionHeading from "../shared/SectionHeading";

export default function ReviewsSection() {
  return (
    <section className="section-padding bg-charcoal text-white">
      <div className="container-site text-center">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <SectionHeading
            eyebrow="Guest experiences"
            title="Your experience matters to us."
            description="Have you visited Meetpoint? Discover guest feedback on Google or share your own experience with the restaurant."
            light
          />

          <a
            href={siteConfig.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-orange px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-dark"
          >
            Find Us on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
