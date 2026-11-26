import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import Image from "next/image";

export default function SiteHeader() {
  return (
    <header className="relative sticky top-0 z-50 bg-charcoal text-white">
      <div className="border-b border-white/10">
        <div className="container-site flex min-h-11 items-center justify-between gap-4 text-xs">
          <p className="text-white/65">
            Turkish & Mediterranean dining in Diani Beach
          </p>

          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="font-medium text-orange transition-colors hover:text-white"
          >
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>

      <div className="container-site flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="group flex flex-col leading-none">
        <Image 
        src={"/images/logo.jpg"}
        alt="logo"
        width={100}
        height={100}
        className="rounded-full my-3"
        />
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-white/55">
            Restaurant · Diani
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/75 transition-colors hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={`https://wa.me/${siteConfig.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden bg-orange px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-dark md:inline-flex"
        >
          Get in Touch
        </a>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border border-white/20 px-4 py-2 text-sm font-semibold">
            Menu <span className="ml-1 text-orange">+</span>
          </summary>

          <nav className="absolute right-0 top-full mt-3 flex w-56 flex-col border border-white/10 bg-charcoal p-3 shadow-xl">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-3 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-orange"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
