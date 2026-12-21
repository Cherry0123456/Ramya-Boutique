import { useState, useEffect } from 'react';
import { MessageCircle, X, Maximize2, Instagram, ExternalLink } from 'lucide-react';
import {
  BRAND,
  DESIGNS,
  DESIGN_CATEGORIES,
  buildWhatsAppUrl,
  type DesignCategory,
  type DesignItem,
} from '../data/boutiqueData';
import { DesignImage } from './DesignImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<DesignCategory>('All Designs');
  const [activeDesign, setActiveDesign] = useState<DesignItem | null>(null);

  const filteredDesigns =
    selectedCategory === 'All Designs'
      ? DESIGNS
      : DESIGNS.filter(
          (design) =>
            design.category === selectedCategory ||
            design.secondaryCategories?.includes(selectedCategory)
        );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDesign(null);
      }
    };
    if (activeDesign) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeDesign]);

  const makeInquiryLink = (design: DesignItem) =>
    buildWhatsAppUrl(
      `Hello ${BRAND.name}! I love this design from your boutique gallery: "${design.title}" (${design.category}). Please share customization options, timeline, and price details.`
    );

  return (
    <section id="collections" className="border-b border-[#B79259]/20 bg-[#FBF7F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#5E684B] uppercase">
              Real Studio Portfolio
            </p>
            <h2
              className="mt-2 font-serif font-semibold leading-tight text-[#6A4565]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
            >
              Signature Blouse Designs
            </h2>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter boutique designs"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#B79259]/35 bg-[#F4ECE8] p-1"
          >
            {DESIGN_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 sm:text-[13px] ${
                    isActive
                      ? 'bg-[#6A4565] text-[#FBF7F4]'
                      : 'text-[#4E414A] hover:text-[#6A4565]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-xs text-[#5E505A] tabular-nums">
          Showing {filteredDesigns.length} custom studio {filteredDesigns.length === 1 ? 'creation' : 'creations'} · Tap any design to view embroidery details up close
        </p>

        {/* Balanced 2x2 Editorial Lookbook Grid matching 4:5 portrait photography */}
        <div className="mt-8 grid gap-7 md:grid-cols-2 lg:gap-8">
          {filteredDesigns.map((design) => (
            <article
              key={design.id}
              className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#B79259]/35 bg-[#F4ECE8]/45 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B79259]/80 hover:shadow-[0_14px_34px_-16px_rgba(106,69,101,0.22)] sm:flex-row"
            >
              {/* 4:5 Portrait Image Frame */}
              <button
                type="button"
                onClick={() => setActiveDesign(design)}
                className="relative block aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#EAE0DA] text-left focus-visible:outline-offset-[-3px] sm:w-[48%]"
                aria-label={`Inspect details for ${design.title}`}
              >
                <DesignImage
                  src={design.image}
                  alt={design.alt}
                  title={design.title}
                  accentHex={design.accentHex}
                  className={`h-full w-full transition-transform duration-500 ease-out ${design.imageClassName ?? 'object-cover'} ${design.hoverScaleClassName ?? 'group-hover:scale-[1.04]'}`}
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B79259]/60 bg-[#FBF7F4]/92 text-[#6A4565] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* Editorial Detail Panel */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5E505A]">
                    <span className="font-medium text-[#5E684B]">
                      {design.category}
                    </span>
                    <span aria-hidden="true" className="text-[#B79259]">·</span>
                    <span>{design.fabric}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-[#2E242B]">
                    {design.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#4E414A]">
                    {design.description}
                  </p>

                  <p className="mt-4 text-xs text-[#5E505A] tabular-nums">
                    {design.technique} · {design.turnaround}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 border-t border-[#B79259]/25 pt-4">
                  <a
                    href={makeInquiryLink(design)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#B79259] bg-[#6A4565] px-4 py-2 text-xs font-medium text-[#FBF7F4] transition-colors duration-200 hover:bg-[#4F314B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#D9BF93]" aria-hidden="true" />
                    <span>Inquire About This Design</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Instagram Lookbook Invitation */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#B79259]/30 bg-[#F4ECE8]/65 px-6 py-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B79259]/45 bg-[#FBF7F4] text-[#6A4565]">
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-[#6A4565]">
                See more daily blouse finishes on Instagram
              </p>
              <p className="text-xs text-[#5E505A]">
                Custom bridal maggam reveals, color matches, and latest orders at {BRAND.instagramHandle}
              </p>
            </div>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#B79259] bg-[#FBF7F4] px-5 py-2 text-xs font-semibold text-[#6A4565] transition-colors hover:bg-[#6A4565] hover:text-[#FBF7F4]"
          >
            <span>Follow {BRAND.instagramHandle}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Quick View Detail Modal */}
      {activeDesign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E242B]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-design-title"
          onClick={() => setActiveDesign(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-[#B79259]/60 bg-[#FBF7F4] md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveDesign(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#B79259]/55 bg-[#FBF7F4]/95 text-[#6A4565] transition-colors hover:bg-[#F4ECE8]"
              aria-label="Close design details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-[#EAE0DA] md:col-span-6">
              <div className="aspect-[4/5] h-full w-full overflow-hidden">
                <DesignImage
                  src={activeDesign.image}
                  alt={activeDesign.alt}
                  title={activeDesign.title}
                  accentHex={activeDesign.accentHex}
                  className={`h-full w-full ${activeDesign.imageClassName ?? 'object-cover'}`}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
              <div>
                <p className="text-xs font-medium tracking-[0.1em] text-[#5E684B] uppercase">
                  {activeDesign.category}
                </p>
                <h3
                  id="modal-design-title"
                  className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#6A4565]"
                >
                  {activeDesign.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#5E505A]">
                  {activeDesign.fabric} · {activeDesign.technique}
                </p>

                <p className="mt-4 text-sm leading-[1.7] text-[#4E414A]">
                  {activeDesign.description}
                </p>

                <div className="mt-6 border-t border-[#B79259]/25 pt-5">
                  <p className="text-xs font-semibold text-[#2E242B]">
                    Embroidery &amp; Stitching Notes
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#4E414A]">
                    {activeDesign.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B79259]"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-xs text-[#5E505A] tabular-nums">
                  Typical crafting window: {activeDesign.turnaround}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-2.5">
                <a
                  href={makeInquiryLink(activeDesign)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#B79259] bg-[#6A4565] px-5 py-2.5 text-sm font-medium text-[#FBF7F4] transition-colors hover:bg-[#4F314B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9BF93]" aria-hidden="true" />
                  <span>Inquire About This Design</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDesign(null)}
                  className="inline-flex min-h-[40px] w-full items-center justify-center rounded-full border border-[#B79259]/40 bg-transparent px-4 py-2 text-xs font-medium text-[#5E505A] transition-colors hover:bg-[#F4ECE8]"
                >
                  Back to Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
