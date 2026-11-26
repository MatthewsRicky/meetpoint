"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { useMenu } from "@/components/menu/MenuProvider";

export default function MenuBrowser() {
  const { menu, isHydrated } = useMenu();

  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const categories = useMemo(
    () =>
      menu.categories
        .filter((category) => category.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [menu.categories],
  );

  const categoryRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    if (!activeCategory) return;

    categoryRefs.current.get(activeCategory)?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    return menu.items
      .filter((item) => item.isAvailable)
      .filter(
        (item) =>
          activeCategory === "all" || item.categoryId === activeCategory,
      )
      .filter((item) => {
        const query = search.trim().toLowerCase();

        return (
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [menu.items, activeCategory, search]);

  if (!isHydrated) {
    return (
      <div className="container-site py-24 text-center text-sm text-charcoal/50">
        Loading menu...
      </div>
    );
  }

  return (
    <div>
      <section className="bg-charcoal py-20 text-white sm:py-28">
        <div className="container-site">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange">
            Discover our menu
          </p>

          <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
            Something good
            <br />
            is always <span className="text-orange">cooking.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/60">
            Explore the flavours of Meetpoint, from stone oven pizza and
            Anatolian shawarma to coffee, tea and refreshing drinks.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
                Food & drinks
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-charcoal sm:text-4xl">
                Explore the menu
              </h2>
            </div>

            <label className="block w-full lg:max-w-sm">
              <span className="sr-only">Search menu</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search dishes and drinks..."
                className="w-full border border-charcoal/15 bg-white px-5 py-4 text-sm text-charcoal outline-none transition focus:border-orange"
              />
            </label>
          </div>

          <div className="sticky top-36 z-30 border-b border-charcoal/10 bg-cream/95 shadow-md rounded-xl my-2 backdrop-blur-md">
            <div className="container-site">
              <div className="overflow-x-auto overscroll-x-contain">
                <div className="flex w-max min-w-full items-center gap-3 py-4">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      ref={(element) => {
                        if (element) {
                          categoryRefs.current.set(category.id, element);
                        } else {
                          categoryRefs.current.delete(category.id);
                        }
                      }}
                      type="button"
                      onClick={() => setActiveCategory(category.id)}
                      className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                        activeCategory === category.id
                          ? "bg-orange text-white"
                          : "bg-charcoal/5 text-charcoal hover:bg-charcoal/10"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const category = categories.find(
                (entry) => entry.id === item.categoryId,
              );

              return (
                <article
                  key={item.id}
                  className="group flex min-h-52 flex-col justify-between border border-charcoal/10 bg-white p-6 transition hover:border-orange/60 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-bold tracking-tight text-charcoal">
                        {item.name}
                      </h3>

                      {item.isFeatured && (
                        <span className="shrink-0 bg-orange/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-orange">
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-6 text-charcoal/60">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-charcoal/10 pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/40">
                      {category?.name}
                    </span>

                    <span className="text-base font-black text-orange">
                      {item.priceLabel}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {visibleItems.length === 0 && (
            <div className="border border-dashed border-charcoal/20 py-16 text-center">
              <p className="font-bold text-charcoal">No menu items found.</p>
              <p className="mt-2 text-sm text-charcoal/50">
                Try another search or category.
              </p>
            </div>
          )}

          <p className="mt-8 text-xs leading-6 text-charcoal/45">
            Menu items and prices shown in this prototype are based on available
            reference material and are subject to confirmation by Meetpoint
            Restaurant.
          </p>
        </div>
      </section>
    </div>
  );
}
