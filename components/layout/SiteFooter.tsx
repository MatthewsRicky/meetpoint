import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export default function SiteFooter() {
  const currentYear = 2026;
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-3xl font-black tracking-tight">
            <Image 
                    src={"/images/logo.jpg"}
                    alt="logo"
                    width={100}
                    height={100}
                    className="rounded-full my-3"
                    />
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            A welcoming place to enjoy Turkish and Mediterranean flavours in the
            heart of Diani Beach.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Explore
          </h2>

          <nav className="mt-5 flex flex-col gap-3">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-sm text-white/65 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Find Us
          </h2>

          <p className="mt-5 text-sm leading-7 text-white/65">
            {siteConfig.location.address}
            <br />
            {siteConfig.location.area}, Kenya
          </p>

          <a
            href={siteConfig.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-orange hover:text-white"
          >
            Get directions →
          </a>

          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="mt-3 block text-sm text-white/65 hover:text-white"
          >
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {currentYear} Meetpoint Restaurant. All rights
            reserved.
          </p>
          <p>Diani Beach, Kenya</p>
        </div>
      </div>
    </footer>
  );
}
