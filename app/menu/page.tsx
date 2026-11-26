import type { Metadata } from "next";

import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore pizza, Anatolian shawarma, grilled dishes, breakfast, coffee and refreshing drinks at Meetpoint Restaurant in Diani Beach.",
};

export default function MenuPage() {
  return (
    <>
      
      <main className="flex-1">
        <MenuBrowser />
      </main>
    
    </>
  );
}
