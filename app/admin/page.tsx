"use client";

import Link from "next/link";
import { useMenu } from "@/components/menu/MenuProvider";

export default function AdminDashboardPage() {
  const { menu, isHydrated } = useMenu();

  const availableItems = menu.items.filter((item) => item.isAvailable).length;

  const featuredItems = menu.items.filter((item) => item.isFeatured).length;

  const activeCategories = menu.categories.filter(
    (category) => category.isActive,
  ).length;

  if (!isHydrated) {
    return <p className="text-sm text-charcoal/50">Loading dashboard...</p>;
  }

  const stats = [
    { label: "Menu items", value: menu.items.length },
    { label: "Available items", value: availableItems },
    { label: "Featured items", value: featuredItems },
    { label: "Active categories", value: activeCategories },
  ];

  return (
    <div>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Overview
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Welcome to Meetpoint.
          </h1>
          <p className="mt-2 text-sm text-charcoal/55">
            Manage your restaurant's digital menu and listings.
          </p>
        </div>

        <Link
          href="/admin/menu"
          className="inline-flex w-fit bg-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-dark"
        >
          Manage menu →
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border border-charcoal/10 bg-white p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/45">
              {stat.label}
            </p>
            <p className="mt-4 text-4xl font-black">{stat.value}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 border border-orange/20 bg-orange/5 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
          Demo environment
        </p>
        <h2 className="mt-3 text-xl font-bold">
          Your menu changes are browser-local.
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-charcoal/65">
          Add dishes, edit prices and manage availability. The public menu will
          reflect your changes in this browser. Other devices will continue to
          show their own saved demo data.
        </p>
        <Link
          href="/menu"
          className="mt-5 inline-block text-sm font-bold text-charcoal underline decoration-orange decoration-2 underline-offset-4"
        >
          Preview the public menu
        </Link>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold">Recently listed items</h2>

        <div className="mt-4 divide-y divide-charcoal/10 border-y border-charcoal/10 bg-white px-5">
          {menu.items.slice(0, 5).map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-4"
            >
              <div>
                <p className="text-sm font-bold">{item.name}</p>
                <p className="mt-1 text-xs text-charcoal/45">
                  {item.priceLabel}
                </p>
              </div>

              <span
                className={`text-xs font-semibold ${
                  item.isAvailable ? "text-green-700" : "text-red-600"
                }`}
              >
                {item.isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
