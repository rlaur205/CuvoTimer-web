import { useState } from 'react';
import { DesignMode } from '../i18n/translations';

interface PhoneMockupProps {
  mode: DesignMode;
  videoSrc?: string;
  imageSrc?: string;
  posterSrc?: string;
  alt: string;
  className?: string;
  stampLabel?: string;
}

export function PhoneMockup({
  mode,
  videoSrc,
  imageSrc,
  posterSrc,
  alt,
  className = '',
  stampLabel,
}: PhoneMockupProps) {
  const [videoReady, setVideoReady] = useState(false);
  const isBrutal = mode === 'brutal';

  return (
    <div className={`relative mx-auto w-[250px] sm:w-[278px] lg:w-[298px] select-none ${className}`}>
      {isBrutal && stampLabel && (
        <div className="absolute -top-3.5 -right-3 z-20 rounded-lg border-2 border-[#1D2520] bg-[#D9F369] px-2.5 py-1 text-[11px] font-mono-num font-extrabold uppercase tracking-wider text-[#1D2520] shadow-[3px_3px_0px_#1D2520] rotate-3">
          {stampLabel}
        </div>
      )}

      <div
        className={`relative aspect-[9/19.4] w-full overflow-hidden transition-all duration-300 ${
          isBrutal
            ? 'rounded-[38px] border-[3.5px] border-[#1D2520] bg-[#1D2520] p-[6px] shadow-[10px_10px_0px_#1D2520]'
            : 'rounded-[44px] border border-white/18 bg-[#12161F] p-[7px] shadow-[0_30px_80px_rgba(0,0,0,0.65)] ring-1 ring-white/10'
        }`}
      >
        {/* Dynamic Island */}
        <div className="pointer-events-none absolute left-1/2 top-[15px] z-20 h-[20px] w-[78px] -translate-x-1/2 rounded-full bg-black/95 ring-1 ring-white/10" />

        {/* Screen */}
        <div
          className={`relative h-full w-full overflow-hidden bg-black ${
            isBrutal ? 'rounded-[30px]' : 'rounded-[36px]'
          }`}
        >
          {videoSrc ? (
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
