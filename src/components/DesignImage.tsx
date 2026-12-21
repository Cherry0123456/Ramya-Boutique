import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface DesignImageProps {
  src: string;
  alt: string;
  title: string;
  accentHex?: string;
  className?: string;
}

export function DesignImage({
  src,
  alt,
  title,
  accentHex = '#6A4565',
  className = 'h-full w-full object-cover',
}: DesignImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
        style={{
          background: `linear-gradient(135deg, ${accentHex} 0%, #2E242B 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D9BF93]/60 text-[#D9BF93]">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="max-w-[24ch] font-serif text-sm text-[#FBF7F4]">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`block ${className}`}
      loading="eager"
      decoding="async"
    />
  );
}
