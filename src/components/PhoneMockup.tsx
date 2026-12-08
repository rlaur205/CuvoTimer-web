import { ReactNode, useState } from 'react';
import { DesignMode } from '../i18n/translations';

export type PhoneSize = 'sm' | 'md' | 'hero' | 'heroSide' | 'heroOuter';

interface PhoneMockupProps {
  mode: DesignMode;
  videoSrc?: string;
  imageSrc?: string;
  posterSrc?: string;
  alt: string;
  size?: PhoneSize;
  subdued?: boolean;
  className?: string;
  children?: ReactNode;
}

const SIZE_CLASSES: Record<PhoneSize, string> = {
  sm: 'w-[186px] sm:w-[210px] lg:w-[228px]',
  md: 'w-[236px] sm:w-[268px] lg:w-[292px] xl:w-[312px]',
  hero: 'w-[204px] sm:w-[232px] lg:w-[206px] xl:w-[244px] 2xl:w-[280px]',
  heroSide: 'w-[144px] lg:w-[142px] xl:w-[174px] 2xl:w-[198px]',
  heroOuter: 'w-[120px] xl:w-[138px] 2xl:w-[158px]',
};

export function PhoneMockup({
  mode,
  videoSrc,
  imageSrc,
  posterSrc,
  alt,
  size = 'md',
  subdued = false,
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
            ? subdued
              ? 'border-[2.5px] border-[#1D2520] bg-[#1D2520] shadow-[5px_5px_0px_#1D2520]'
              : 'border-[3.5px] border-[#1D2520] bg-[#1D2520] shadow-[10px_10px_0px_#1D2520]'
            : subdued
            ? 'border border-white/[0.1] bg-[#0D111B] shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
            : 'border border-white/[0.16] bg-[#0F1420] shadow-[0_36px_100px_rgba(0,0,0,0.75)] ring-1 ring-inset ring-white/15'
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
