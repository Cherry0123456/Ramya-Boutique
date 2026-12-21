import { useState } from 'react';
import { BRAND } from '../data/boutiqueData';

interface BrandEmblemProps {
  className?: string;
  ringClassName?: string;
}

export function BrandEmblem({
  className = 'h-11 w-11',
  ringClassName = 'border border-[#B79259]/55',
}: BrandEmblemProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-full bg-[#F4ECE8] font-serif text-sm font-semibold text-[#6A4565] ${ringClassName} ${className}`}
        aria-hidden="true"
      >
        HR
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#F4ECE8] shadow-sm ${ringClassName} ${className}`}
    >
      <img
        src={BRAND.logoUrl}
        alt="House of Ramya official logo"
        onError={() => setHasError(true)}
        className="h-full w-full scale-[1.52] object-cover object-[50%_47.5%]"
      />
    </div>
  );
}
