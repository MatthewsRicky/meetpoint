"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint! I'd like to make an enquiry.",
)}`;

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile navigation after changing routes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 text-white transition-all duration-300 ${
        isScrolled
          ? "bg-charcoal/90 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-charcoal"
      }`}
    >
      {/* Top information bar */}
      <div className="hidden border-b border-white/10 sm:block">
        <div className="container-site flex min-h-10 items-center justify-between gap-4 text-xs">
          <p className="text-white/65">
            Turkish & Mediterranean dining in Diani Beach
          </p>

          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="font-semibold text-white/85 transition-colors hover:text-orange"
          >
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container-site relative flex min-h-[76px] items-center justify-between gap-5">
        {/* Logo and brand */}
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="Meetpoint Restaurant"
            width={52}
            height={52}
            priority
            className="size-12 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-[0.16em] text-white">
              MEETPOINT
            </span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/50">
              Restaurant · Diani
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  isActive ? "text-orange" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}

                <span
                  className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left bg-orange transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-dark lg:inline-flex"
        >
          Get in Touch
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-orange hover:bg-white/5 lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-white/10 bg-charcoal shadow-2xl transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav className="container-site flex flex-col py-4">
          {siteConfig.navigation.map((item, index) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                className={`flex items-center justify-between border-b border-white/10 px-2 py-4 text-base font-semibold transition-colors ${
                  isActive ? "text-orange" : "text-white/80 hover:text-orange"
                }`}
              >
                {item.label}

                <ArrowUpRight
                  size={17}
                  className={isActive ? "text-orange" : "text-white/30"}
                />
              </Link>
            );
          })}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-orange px-5 py-4 text-sm font-bold text-white transition hover:bg-orange-dark"
          >
            Get in Touch
            <ArrowUpRight size={17} />
          </a>

          <div className="mt-5 flex items-center justify-between text-xs text-white/45">
            <span>Turkish & Mediterranean dining</span>
            <span>Diani Beach</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
