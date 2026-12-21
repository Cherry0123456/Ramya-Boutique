import { ArrowRight } from 'lucide-react';
import { ORDER_STEPS, BRAND, buildWhatsAppUrl } from '../data/boutiqueData';
import { BrandEmblem } from './BrandEmblem';

export function ProcessSection() {
  const startOrderUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}! I would like to start a custom order. Here are my saree details:`
  );

  return (
    <section
      id="our-craft"
      className="border-b border-[#B79259]/25 bg-[#4F314B] py-16 text-[#FBF7F4] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BrandEmblem
              className="h-14 w-14 sm:h-16 sm:w-16"
              ringClassName="border-2 border-[#D9BF93]"
            />
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D9BF93] uppercase">
                How It Works
              </p>
              <h2
                className="mt-1 font-serif font-semibold leading-tight text-[#FBF7F4]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)' }}
              >
                Tailored Around Your Saree
              </h2>
            </div>
          </div>

          <a
            href={startOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full border border-[#D9BF93]/70 bg-transparent px-6 py-2.5 text-sm font-medium text-[#FBF7F4] transition-colors duration-200 hover:bg-[#6A4565] md:self-auto"
          >
            <span>Book a Custom Order</span>
            <ArrowRight className="h-4 w-4 text-[#D9BF93]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12 lg:gap-8">
          {ORDER_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex h-full flex-col rounded-sm border border-[#D9BF93]/28 bg-[#3E253B]/55 p-6 sm:p-7"
            >
              <span className="font-serif text-sm font-medium tracking-[0.06em] text-[#D9BF93] tabular-nums">
                {item.step}
              </span>

              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#FBF7F4]">
                {item.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#EDE3EA]/90">
                {item.description}
              </p>

              <p className="mt-6 border-t border-[#D9BF93]/20 pt-4 text-xs text-[#D9BF93]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
