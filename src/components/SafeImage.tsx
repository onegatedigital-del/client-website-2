import { useState } from 'react';
import { Home } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  roundedClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  roundedClassName = 'rounded-lg',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F6F7F6] text-[#111315] border border-[#E2E5E3] ${roundedClassName} ${className}`}
      >
        <Home className="w-7 h-7 text-[#1B4D3E] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-[#4F565E] px-3 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${roundedClassName} ${className}`}
    />
  );
}
