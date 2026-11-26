import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "Our Menu",
  description:
    "Explore pizza, Anatolian shawarma, grilled dishes, breakfast, coffee and refreshing drinks at Meetpoint Restaurant in Diani Beach.",
};

export default function MenuPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <MenuBrowser />
      </main>
      <SiteFooter />
    </>
  );
}
