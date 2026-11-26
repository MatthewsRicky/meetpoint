"use client"

import Image from "next/image";
import Link from "next/link";
import { foodHighlights } from "../data/food-highlights";
import SectionHeading from "../shared/SectionHeading";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { motion } from "framer-motion";

export default function FoodHighlightsSection() {
  return (
    <section className="section-padding bg-white">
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
        className="container-site"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Something delicious"
            title="Discover our favourites."
            description="From Turkish-inspired favourites to pizzas and grilled selections, explore some of the food experiences waiting for you."
          />

          <Link
            href="/menu"
            className="shrink-0 text-sm font-bold text-orange transition hover:text-orange-dark"
          >
            View Full Menu →
          </Link>
        </div>

        <Stagger stagger={0.12}>
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {foodHighlights.map((food) => (
                <article key={food.name} className="group">
                  <div className="relative overflow-hidden rounded-2xl bg-cream">
                    <Image
                      src={food.image}
                      alt={food.name}
                      width={600}
                      height={720}
                      className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <span className="absolute bottom-4 left-4 rounded-full bg-charcoal/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                      {food.label}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-charcoal">
                    {food.name}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-charcoal/65">
                    {food.description}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </Stagger>
      </motion.div>
    </section>
  );
}
