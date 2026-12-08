import { ReactNode, useState } from 'react';
import { DesignMode } from '../i18n/translations';

interface PhoneMockupProps {
  mode: DesignMode;
  videoSrc?: string;
  imageSrc?: string;
  posterSrc?: string;
  alt: string;
  className?: string;
  children?: ReactNode;
}

export function PhoneMockup({
  mode,
  videoSrc,
  imageSrc,
  posterSrc,
  alt,
  className = '',
  children,
}: PhoneMockupProps) {
  const [videoReady, setVideoReady] = useState(false);
  const isBrutal = mode === 'brutal';

  return (
    <div className={`relative mx-auto w-[244px] sm:w-[276px] lg:w-[296px] select-none ${className}`}>
      <div
        className={`relative aspect-[9/19.4] w-full overflow-hidden rounded-[40px] p-2 transition-[background-color,border-color,box-shadow] duration-200 ${
          isBrutal
            ? 'border-2 border-[#1D2520] bg-[#1D2520] shadow-[6px_6px_0px_#1D2520]'
            : 'border border-white/12 bg-[#11151E] shadow-[0_24px_64px_rgba(0,0,0,0.55)]'
        }`}
      >
        {/* Dynamic Island */}
        <div className="pointer-events-none absolute left-1/2 top-3.5 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />

        {/* Screen (nested radius: 40 - 8 = 32px) */}
        <div className="relative h-full w-full overflow-hidden rounded-[32px] bg-black">
          {children ? (
            children
          ) : videoSrc ? (
            <video
              key={videoSrc}
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              loop
              muted
              playsInline
              onLoadedData={() => setVideoReady(true)}
              className={`h-full w-full object-cover transition-opacity duration-500 ${
                videoReady ? 'opacity-100' : 'opacity-95'
              }`}
              aria-label={alt}
            />
          ) : imageSrc ? (
            <img
              key={imageSrc}
              src={imageSrc}
              alt={alt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
