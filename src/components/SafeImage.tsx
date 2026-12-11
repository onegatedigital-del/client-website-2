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
        className={`flex flex-col items-center justify-center bg-[#F1ECE4] text-[#1B2A3A] border border-[#E4DED3] ${roundedClassName} ${className}`}
      >
        <Home className="w-7 h-7 text-[#8F6F40] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-[#5B6573] px-3 text-center">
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
