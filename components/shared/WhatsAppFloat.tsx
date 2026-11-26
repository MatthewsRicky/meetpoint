import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
  "Hello Meetpoint! I'd like to make an enquiry.",
)}`;

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Meetpoint on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110 hover:shadow-2xl sm:bottom-7 sm:right-7 sm:size-16"
    >
      <MessageCircle size={29} strokeWidth={2.2} />

      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-charcoal px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 sm:block">
        Chat with us
      </span>
    </a>
  );
}
