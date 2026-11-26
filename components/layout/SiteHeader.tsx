"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 text-white transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/15 bg-charcoal/80 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-charcoal"
      }`}
    >
      {/* Top information bar */}
      <div className="border-b border-white/20">
        <div className="container-site flex min-h-11 items-center justify-between gap-4 text-xs">
          <p className="text-white/85">
            Turkish & Mediterranean dining in Diani Beach
          </p>

          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="font-semibold text-white transition-colors hover:text-charcoal"
          >
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-site flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-4 leading-none">
          <Image
            src="/images/logo.jpg"
            alt="Meetpoint Restaurant"
            width={60}
            height={90}
            className="my-3 rounded-full"
          />

          <span className="mt-1 text-[12px] lg:text-[8px] font-semibold uppercase tracking-[0.3em] text-white/75">
            Restaurant · Diani
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/90 transition-colors hover:text-orange"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a
          href={`https://wa.me/${siteConfig.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden bg-orange px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-green rounded lg:inline-flex"
        >
          Get in Touch
        </a>

        {/* Mobile navigation */}
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded border border-white/40 px-4 py-2 text-sm font-semibold">
            Menu <span className="ml-1 text-charcoal">+</span>
          </summary>

          <nav className="fixed inset-x-0 top-[132px] z-50 flex w-full flex-col border-t border-white/15 bg-charcoal p-4 shadow-xl">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-3 text-sm text-white/85 transition-colors hover:bg-white/5 hover:text-orange"
              >
                {item.label}
              </Link>
            ))}

            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-orange px-3 py-3 text-center text-sm font-bold text-white"
            >
              Get in Touch
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
