import { useState, useEffect } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/boutiqueData';
import { BrandEmblem } from './BrandEmblem';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Designs', href: '#collections' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#our-craft' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Hello House of Ramya! I would like to inquire about custom stitching or embroidery work.'
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#B79259]/35 bg-[#FBF7F4]/95 backdrop-blur-md'
          : 'border-[#B79259]/20 bg-[#FBF7F4]'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-6xl items-center justify-between gap-4 px-4 sm:h-[76px] sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Official Circular Logo + Wordmark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:rounded-sm"
          aria-label="House of Ramya Home"
        >
          <BrandEmblem className="h-10 w-10 sm:h-11 sm:w-11" />
          <span className="font-serif text-[17px] font-semibold tracking-[0.11em] text-[#6A4565] sm:text-lg">
            HOUSE OF RAMYA
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-underline shrink-0 whitespace-nowrap text-sm font-medium text-[#4A3C46] transition-colors duration-200 hover:text-[#6A4565]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary WhatsApp button + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#B79259]/70 bg-[#6A4565] px-5 py-2.5 text-sm font-medium text-[#FBF7F4] transition-colors duration-200 hover:bg-[#4F314B] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#D9BF93]" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#B79259]/45 text-[#6A4565] transition-colors hover:bg-[#F4ECE8] md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-[#B79259]/25 bg-[#FBF7F4] px-4 pb-5 pt-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#B79259]/15">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#4A3C46] transition-colors hover:text-[#6A4565]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#B79259]/70 bg-[#6A4565] px-5 py-2.5 text-sm font-medium text-[#FBF7F4] transition-colors hover:bg-[#4F314B]"
          >
            <MessageCircle className="h-4 w-4 text-[#D9BF93]" aria-hidden="true" />
            <span>WhatsApp {BRAND.phoneDisplay}</span>
          </a>
        </div>
      )}
    </header>
  );
}
