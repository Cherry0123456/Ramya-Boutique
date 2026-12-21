import { Scissors, Crown, Sparkles, Cpu } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/boutiqueData';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const props = { className: 'h-5 w-5 text-[#5E684B]', strokeWidth: 1.6, 'aria-hidden': true as const };
  switch (iconKey) {
    case 'scissors':
      return <Scissors {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-[#B79259]/20 bg-[#EEF0EA]/75 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#5E684B] uppercase">
              Tailoring &amp; Embroidery
            </p>
            <h2
              className="mt-2 font-serif font-semibold leading-tight text-[#6A4565]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)' }}
            >
              Our Boutique Services
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5E505A]">
            Thoughtful pattern drafting, saree-matched palettes, and fine hand
            or machine embroidery crafted in-house.
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-[#B79259]/25 border-y border-[#B79259]/30 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex h-full flex-col py-7 sm:px-5 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B79259]/45 bg-[#FBF7F4]">
                  <ServiceIcon iconKey={service.iconKey} />
                </div>
                <span className="font-serif text-sm font-medium text-[#B79259] tabular-nums">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-xl font-semibold text-[#6A4565]">
                {service.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-[#4E414A]">
                {service.description}
              </p>

              <p className="mt-5 text-xs font-medium text-[#5E684B]">
                {service.highlights}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
