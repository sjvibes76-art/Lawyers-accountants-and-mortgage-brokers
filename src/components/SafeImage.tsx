import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackInitials?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackInitials,
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EDF0F5] via-[#E3E9FD]/50 to-[#D5DAE3] text-[#1C1F26] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        {fallbackInitials ? (
          <span className="font-serif text-3xl font-semibold tracking-tight text-[#1C1F26]">
            {fallbackInitials}
          </span>
        ) : (
          <Building2 className="h-8 w-8 text-[#2F5BEA] mb-2" aria-hidden="true" />
        )}
        {fallbackTitle && (
          <span className="mt-2 text-xs font-medium text-[#6B7280] max-w-[18ch]">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
