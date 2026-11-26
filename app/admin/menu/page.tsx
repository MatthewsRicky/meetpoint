import MenuManager from "@/components/admin/MenuManager";

export const metadata = {
  title: "Menu Management | Meetpoint",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminMenuPage() {
  return <MenuManager />;
}
