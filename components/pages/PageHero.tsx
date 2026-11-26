"use client"

import Image from "next/image";
import { motion } from "framer-motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="bg-charcoal text-white">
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
        className="container-site grid min-h-[440px] items-center gap-10 py-16 md:grid-cols-2 md:py-20"
      >
        <div className="max-w-xl">
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55 },
              },
            }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-orange"
          >
            {eyebrow}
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
            className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}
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
            className="mt-6 max-w-lg leading-8 text-white/65"
          >
            {description}
          </motion.p>
        </div>

        <div className="relative h-[280px] overflow-hidden rounded-2xl sm:h-[360px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
