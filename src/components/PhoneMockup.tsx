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

const FRAME_STYLES: Record<
  PhoneSize,
  {
    outer: string;
    screen: string;
    island: string;
    brutalBorder: string;
    brutalSubduedBorder: string;
  }
> = {
  hero: {
    outer: 'rounded-[30px] sm:rounded-[34px] xl:rounded-[36px] p-[4px] sm:p-[5px] xl:p-[6px]',
    screen: 'rounded-[26px] sm:rounded-[29px] xl:rounded-[30px]',
    island:
      'top-[10px] sm:top-[11px] xl:top-[12px] h-[14px] sm:h-[16px] xl:h-[18px] w-[58px] sm:w-[66px] xl:w-[74px]',
    brutalBorder:
      'border-[1.5px] sm:border-[2px] border-[#1D2520] bg-[#1D2520] shadow-[5px_5px_0px_#1D2520] sm:shadow-[7px_7px_0px_#1D2520]',
    brutalSubduedBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[4px_4px_0px_#1D2520]',
  },
  md: {
    outer: 'rounded-[30px] sm:rounded-[32px] p-[4px] sm:p-[5px]',
    screen: 'rounded-[26px] sm:rounded-[27px]',
    island: 'top-[10px] sm:top-[11px] h-[14px] sm:h-[16px] w-[58px] sm:w-[64px]',
    brutalBorder:
      'border-[1.5px] sm:border-[2px] border-[#1D2520] bg-[#1D2520] shadow-[5px_5px_0px_#1D2520] sm:shadow-[6px_6px_0px_#1D2520]',
    brutalSubduedBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[4px_4px_0px_#1D2520]',
  },
  sm: {
    outer: 'rounded-[30px] p-[4px]',
    screen: 'rounded-[26px]',
    island: 'top-[9px] h-[14px] w-[56px]',
    brutalBorder: 'border-[2px] border-[#1D2520] bg-[#1D2520] shadow-[5px_5px_0px_#1D2520]',
    brutalSubduedBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[3px_3px_0px_#1D2520]',
  },
  heroSide: {
    outer: 'rounded-[28px] p-[4px]',
    screen: 'rounded-[24px]',
    island: 'top-[9px] h-[13px] w-[50px]',
    brutalBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[4px_4px_0px_#1D2520]',
    brutalSubduedBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[4px_4px_0px_#1D2520]',
  },
  heroOuter: {
    outer: 'rounded-[24px] p-[3px]',
    screen: 'rounded-[21px]',
    island: 'top-[7px] h-[11px] w-[40px]',
    brutalBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[3px_3px_0px_#1D2520]',
    brutalSubduedBorder: 'border-[1.5px] border-[#1D2520] bg-[#1D2520] shadow-[3px_3px_0px_#1D2520]',
  },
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
  const frame = FRAME_STYLES[size];

  return (
    <div className={`phone-mockup relative mx-auto select-none ${SIZE_CLASSES[size]} ${className}`}>
      <div
        className={`relative aspect-[9/19.4] w-full overflow-hidden transition-[background-color,border-color,box-shadow] duration-200 ${frame.outer} ${
          isBrutal
            ? subdued
              ? frame.brutalSubduedBorder
              : frame.brutalBorder
            : subdued
            ? 'border border-white/[0.1] bg-[#0D111B] shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
            : 'border border-white/[0.16] bg-[#0F1420] shadow-[0_36px_100px_rgba(0,0,0,0.75)] ring-1 ring-inset ring-white/15'
        }`}
      >
        {/* Dynamic Island */}
        <div
          className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-black ${frame.island}`}
        />

        {/* Screen */}
        <div className={`relative h-full w-full overflow-hidden bg-black ${frame.screen}`}>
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
