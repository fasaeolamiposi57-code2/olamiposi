import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 text-zinc-400 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 mb-2 text-amber-500/70" aria-hidden="true" />
        <span className="text-xs font-medium text-zinc-300 max-w-[22ch] leading-snug">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-zinc-900 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
