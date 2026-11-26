"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { initialMenu } from "@/data/menu";
import type { MenuContextValue, MenuData, MenuItem } from "@/types/menu";

const STORAGE_KEY = "meetpoint-menu-demo-v2";

const MenuContext = createContext<MenuContextValue | null>(null);

export function MenuProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [menu, setMenu] = useState<MenuData>(initialMenu);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedMenu = localStorage.getItem(STORAGE_KEY);

      if (storedMenu) {
        setMenu(JSON.parse(storedMenu) as MenuData);
      }
    } catch {
      console.warn("Could not load the saved Meetpoint demo menu.");
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(menu));
    } catch {
      console.warn("Could not save the Meetpoint demo menu.");
    }
  }, [menu, isHydrated]);

  const addItem = useCallback((item: MenuItem) => {
    setMenu((current) => ({
      ...current,
      items: [...current.items, item],
    }));
  }, []);

  const updateItem = useCallback((id: string, updates: Partial<MenuItem>) => {
    setMenu((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    }));
  }, []);

  const deleteItem = useCallback((id: string) => {
    setMenu((current) => ({
      ...current,
      items: current.items.filter((item) => item.id !== id),
    }));
  }, []);

  const resetMenu = useCallback(() => {
    setMenu(initialMenu);
  }, []);

  const value = useMemo(
    () => ({
      menu,
      isHydrated,
      addItem,
      updateItem,
      deleteItem,
      resetMenu,
    }),
    [menu, isHydrated, addItem, updateItem, deleteItem, resetMenu],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error("useMenu must be used within a MenuProvider");
  }

  return context;
}
