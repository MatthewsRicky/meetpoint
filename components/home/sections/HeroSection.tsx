"use client"

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[650px] bg-charcoal text-white md:min-h-[760px]">
      <Image
        src="/images/gallery/hero-dining.png"
        alt="Dining experience at Meetpoint Restaurant"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/65 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.14,
              delayChildren: 0.15,
            },
          },
        }}
        className="container-site relative flex min-h-[650px] items-center py-24 md:min-h-[760px]"
      >
        <div className="max-w-3xl">
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55 },
              },
            }}
            className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55 },
                },
              }}
              className="h-px w-9 bg-orange"
            />
            Turkish & Mediterranean Dining
          </motion.span>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65 },
              },
            }}
            className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Good food.
            <br />
            Great moments.
            <br />
            <span className="text-orange">Meetpoint.</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55 },
              },
            }}
            className="mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg"
          >
            Discover a welcoming dining experience with Turkish-inspired
            flavours, satisfying meals and something for every occasion in Diani
            Beach.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5 },
              },
            }}
            className="mt-9 flex flex-wrap gap-4"
          >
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
          </motion.div>

          <p className="mt-10 text-sm text-white/60">
            {siteConfig.location.address} · {siteConfig.location.area}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
