"use client";

import { useState, type FormEvent } from "react";
import { useMenu } from "@/components/menu/MenuProvider";

export default function MenuManager() {
  const { menu, isHydrated, addItem, updateItem, deleteItem, resetMenu } =
    useMenu();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [priceLabel, setPriceLabel] = useState("");
  const [categoryId, setCategoryId] = useState("pizza");
  const [formMessage, setFormMessage] = useState("");

  if (!isHydrated) {
    return <p className="text-sm text-charcoal/50">Loading menu...</p>;
  }

  const activeCategories = menu.categories
    .filter((category) => category.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  function handleAddItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !priceLabel.trim() || !categoryId) {
      setFormMessage("Please complete the name, price and category.");
      return;
    }

    addItem({
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      priceLabel: priceLabel.trim(),
      categoryId,
      isAvailable: true,
      isFeatured: false,
      sortOrder: menu.items.length + 1,
    });

    setName("");
    setDescription("");
    setPriceLabel("");
    setFormMessage("Menu item added successfully.");
  }

  function handleReset() {
    const confirmed = window.confirm(
      "Reset the demo menu? All your browser-local changes will be lost.",
    );

    if (confirmed) {
      resetMenu();
      setFormMessage("Demo menu restored to its original state.");
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Menu management
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Manage your menu
          </h1>
          <p className="mt-2 text-sm text-charcoal/55">
            Add dishes, edit details and control item availability.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="w-fit border border-charcoal/15 px-4 py-3 text-xs font-bold text-charcoal/65 transition hover:border-red-400 hover:text-red-600"
        >
          Reset demo data
        </button>
      </div>

      <section className="mt-10 border border-charcoal/10 bg-white p-5 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold">Add a menu item</h2>
          <p className="mt-1 text-sm text-charcoal/50">
            Create a new listing for the public menu.
          </p>
        </div>

        <form onSubmit={handleAddItem} className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal/55">
              Item name
            </span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Chicken Burger"
              className="w-full border border-charcoal/15 px-4 py-3 text-sm outline-none focus:border-orange"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal/55">
              Price
            </span>
            <input
              value={priceLabel}
              onChange={(event) => setPriceLabel(event.target.value)}
              placeholder="e.g. KES 850"
              className="w-full border border-charcoal/15 px-4 py-3 text-sm outline-none focus:border-orange"
            />
          </label>

          <label className="block md:col-span-2">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal/55">
              Description
            </span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              placeholder="Describe the dish..."
              className="w-full resize-y border border-charcoal/15 px-4 py-3 text-sm outline-none focus:border-orange"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-charcoal/55">
              Category
            </span>
            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              className="w-full border border-charcoal/15 bg-white px-4 py-3 text-sm outline-none focus:border-orange"
            >
              {activeCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-orange px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-dark"
            >
              Add menu item
            </button>
          </div>

          {formMessage && (
            <p className="text-sm text-charcoal/65 md:col-span-2" role="status">
              {formMessage}
            </p>
          )}
        </form>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Current menu items</h2>
            <p className="mt-1 text-sm text-charcoal/50">
              {menu.items.length} items in your demo menu.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {menu.items.map((item) => {
            const category = menu.categories.find(
              (entry) => entry.id === item.categoryId,
            );

            return (
              <article
                key={item.id}
                className="border border-charcoal/10 bg-white p-5 sm:p-6"
              >
                <div className="grid gap-5 lg:grid-cols-[1fr_1fr_auto] lg:items-start">
                  <div className="space-y-3">
                    <label className="block">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-charcoal/40">
                        Item name
                      </span>
                      <input
                        value={item.name}
                        onChange={(event) =>
                          updateItem(item.id, { name: event.target.value })
                        }
                        className="w-full border-b border-charcoal/15 py-2 text-sm font-bold outline-none focus:border-orange"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-charcoal/40">
                        Description
                      </span>
                      <textarea
                        value={item.description}
                        onChange={(event) =>
                          updateItem(item.id, {
                            description: event.target.value,
                          })
                        }
                        rows={2}
                        className="w-full resize-y border-b border-charcoal/15 py-2 text-sm outline-none focus:border-orange"
                      />
                    </label>
                  </div>

                  <div className="space-y-4">
                    <label className="block">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-charcoal/40">
                        Price
                      </span>
                      <input
                        value={item.priceLabel}
                        onChange={(event) =>
                          updateItem(item.id, {
                            priceLabel: event.target.value,
                          })
                        }
                        className="w-full border-b border-charcoal/15 py-2 text-sm font-bold outline-none focus:border-orange"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-charcoal/40">
                        Category
                      </span>
                      <select
                        value={item.categoryId}
                        onChange={(event) =>
                          updateItem(item.id, {
                            categoryId: event.target.value,
                          })
                        }
                        className="w-full border-b border-charcoal/15 bg-white py-2 text-sm outline-none focus:border-orange"
                      >
                        {menu.categories.map((entry) => (
                          <option key={entry.id} value={entry.id}>
                            {entry.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <p className="text-xs text-charcoal/40">
                      Current category: {category?.name ?? "Unassigned"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-4 lg:w-36 lg:flex-col">
                    <label className="flex items-center gap-2 text-xs font-semibold">
                      <input
                        type="checkbox"
                        checked={item.isAvailable}
                        onChange={(event) =>
                          updateItem(item.id, {
                            isAvailable: event.target.checked,
                          })
                        }
                        className="accent-orange"
                      />
                      Available
                    </label>

                    <label className="flex items-center gap-2 text-xs font-semibold">
                      <input
                        type="checkbox"
                        checked={item.isFeatured}
                        onChange={(event) =>
                          updateItem(item.id, {
                            isFeatured: event.target.checked,
                          })
                        }
                        className="accent-orange"
                      />
                      Featured
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete "${item.name}"?`)) {
                          deleteItem(item.id);
                        }
                      }}
                      className="text-left text-xs font-bold text-red-600 hover:text-red-800"
                    >
                      Delete item
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
