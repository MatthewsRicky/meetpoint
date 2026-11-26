export const siteConfig = {
  name: "Meetpoint Restaurant",
  shortName: "Meetpoint",
  description:
    "Discover Turkish and Mediterranean dining at Meetpoint Restaurant in Diani Beach, Kenya. Explore our menu, food and restaurant experience.",
  url: "https://meetpoint.vercel.app",
  location: {
    address: "Pioneer Mall, Diani Beach Road",
    area: "Diani Beach",
    county: "Kwale County",
    country: "Kenya",
    mapsUrl:
      "https://www.google.com/maps/place/meetpoint+Restaurant/@-4.290755,39.5827682,17.56z/",
  },
  contact: {
    phone: "+254117424242",
    whatsapp: "254117424242",
  },
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Our Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
