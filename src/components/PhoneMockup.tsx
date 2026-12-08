import { ReactNode, useState } from 'react';
import { DesignMode } from '../i18n/translations';

interface PhoneMockupProps {
  mode: DesignMode;
  videoSrc?: string;
  imageSrc?: string;
  posterSrc?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: ReactNode;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-[190px] sm:w-[216px] lg:w-[236px]',
  md: 'w-[240px] sm:w-[272px] lg:w-[296px] xl:w-[316px]',
  lg: 'w-[196px] sm:w-[224px] lg:w-[208px] xl:w-[242px] 2xl:w-[276px]',
};

export function PhoneMockup({
  mode,
  videoSrc,
  imageSrc,
  posterSrc,
  alt,
  size = 'md',
  className = '',
  children,
}: PhoneMockupProps) {
  const [videoReady, setVideoReady] = useState(false);
  const isBrutal = mode === 'brutal';

  return (
    <div className={`relative mx-auto select-none ${SIZE_CLASSES[size]} ${className}`}>
      <div
        className={`relative aspect-[9/19.4] w-full overflow-hidden rounded-[40px] p-2 transition-[background-color,border-color,box-shadow] duration-200 ${
          isBrutal
            ? 'border-2 border-[#1D2520] bg-[#1D2520] shadow-[8px_8px_0px_#1D2520]'
            : 'border border-white/[0.14] bg-[#0F1420] shadow-[0_32px_90px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/15'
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
