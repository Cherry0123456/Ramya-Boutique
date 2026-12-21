import { ArrowDownRight, MessageCircle, Award } from 'lucide-react';
import { BRAND, DESIGNS, buildWhatsAppUrl } from '../data/boutiqueData';
import { BrandEmblem } from './BrandEmblem';
import { DesignImage } from './DesignImage';

export function HeroSection() {
  const heroMain = DESIGNS[0]; // Charcoal Scalloped Floral Maggam
  const heroTopRight = DESIGNS[1]; // Peacock Teal Bird & Vine
  const heroBottomRight = DESIGNS[2]; // Mustard Lotus Back-Neck

  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}! I saw your designs online and would like to book a custom blouse or embroidery order.`
  );

  return (
    <section
      id="home"
      className="atelier-glow relative overflow-x-clip border-b border-[#B79259]/20 bg-[#FBF7F4]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.16em] text-[#5E684B] uppercase">
              {BRAND.subtitle} · Vidya Nagar, Guntur
            </p>

            <h1
              className="mt-4 font-serif font-semibold leading-[1.08] tracking-[-0.015em] text-[#6A4565]"
              style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)' }}
            >
              Stitching Dreams, Designing Elegance
            </h1>

            <p className="mt-3 font-serif text-lg italic text-[#5E684B] sm:text-xl">
              {BRAND.taglineSub}
            </p>

            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.72] text-[#4E414A] sm:text-base">
              Custom Indian ethnic wear, intricate hand maggam work, and crisp
              computer embroidery thoughtfully crafted to match your sarees.
              Every blouse and festive ensemble is stitched to your exact
              measurements for an effortless fit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#6A4565] px-7 py-3 text-sm font-medium text-[#FBF7F4] transition-colors duration-200 hover:bg-[#4F314B]"
              >
                <span>Explore Designs</span>
                <ArrowDownRight className="h-4 w-4 text-[#D9BF93]" aria-hidden="true" />
              </a>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#B79259] bg-[#FBF7F4] px-6 py-3 text-sm font-medium text-[#6A4565] transition-colors duration-200 hover:bg-[#F4ECE8]"
              >
                <MessageCircle className="h-4 w-4 text-[#5E684B]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#B79259]/25 pt-6 text-xs text-[#5E505A]">
              <span>100% Custom Tailoring</span>
              <span aria-hidden="true" className="text-[#B79259]">·</span>
              <span>Hand Maggam &amp; Beadwork</span>
              <span aria-hidden="true" className="text-[#B79259]">·</span>
              <span>Computer Embroidery</span>
            </div>
          </div>

          {/* Right Arched Atelier Collage featuring real House of Ramya designs + crest */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-3.5 sm:gap-4">
              {/* Primary Arched Portrait Frame */}
              <div className="relative col-span-7">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-sm border border-[#B79259]/50 bg-[#F4ECE8] p-2">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[2px] bg-[#E8DDD7]">
                    <DesignImage
                      src={heroMain.image}
                      alt={heroMain.alt}
                      title={heroMain.title}
                      accentHex={heroMain.accentHex}
                      className={`h-full w-full transition-transform duration-500 ease-out hover:scale-[1.03] ${heroMain.imageClassName ?? 'object-cover'}`}
                    />
                  </div>
                </div>

                {/* Official Logo Crest resting subtly on the arch shoulder */}
                <div className="absolute -left-3 -top-4 sm:-left-5 sm:-top-5">
                  <BrandEmblem
                    className="h-16 w-16 sm:h-24 sm:w-24"
                    ringClassName="border-2 border-[#B79259] shadow-[0_12px_28px_-8px_rgba(79,49,75,0.28)]"
                  />
                </div>
              </div>

              {/* Right Stacked Studio Pair */}
              <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                <div className="overflow-hidden rounded-sm border border-[#B79259]/45 bg-[#F4ECE8] p-1.5">
                  <div className="aspect-[4/4.2] w-full overflow-hidden rounded-[2px] bg-[#E8DDD7]">
                    <DesignImage
                      src={heroTopRight.image}
                      alt={heroTopRight.alt}
                      title={heroTopRight.title}
                      accentHex={heroTopRight.accentHex}
                      className={`h-full w-full transition-transform duration-500 ease-out hover:scale-[1.04] ${heroTopRight.imageClassName ?? 'object-cover'}`}
                    />
                  </div>
                </div>

                <div className="overflow-hidden rounded-sm border border-[#B79259]/45 bg-[#F4ECE8] p-1.5">
                  <div className="aspect-[4/4.2] w-full overflow-hidden rounded-[2px] bg-[#E8DDD7]">
                    <DesignImage
                      src={heroBottomRight.image}
                      alt={heroBottomRight.alt}
                      title={heroBottomRight.title}
                      accentHex={heroBottomRight.accentHex}
                      className={`h-full w-full transition-transform duration-500 ease-out ${heroBottomRight.imageClassName ?? 'object-cover'}`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Tailoring Seal Note */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-sm border border-[#B79259]/30 bg-[#F4ECE8]/80 px-4 py-2.5 text-xs text-[#4E414A]">
              <span className="inline-flex items-center gap-2 font-medium text-[#6A4565]">
                <Award className="h-3.5 w-3.5 shrink-0 text-[#5E684B]" aria-hidden="true" />
                <span>100% Custom Tailoring &amp; Perfect Fit</span>
              </span>
              <span className="hidden text-[#5E505A] sm:inline">Guntur Studio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
