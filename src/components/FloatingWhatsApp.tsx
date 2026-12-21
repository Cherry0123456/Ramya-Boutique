import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/boutiqueData';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${BRAND.name}! I would like to inquire about custom blouse stitching or embroidery work.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with House of Ramya on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#D9BF93] bg-[#6A4565] px-4 text-[#FBF7F4] shadow-[0_10px_28px_-6px_rgba(79,49,75,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#4F314B] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 text-[#D9BF93]" aria-hidden="true" />
      <span className="hidden text-xs font-medium tracking-wide sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
