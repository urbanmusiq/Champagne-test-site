import React, { useState } from 'react';
import { ChampagneProduct } from '../data/champagnes';

interface ChampagneImageProps {
  src: string;
  alt: string;
  cropStyle?: ChampagneProduct['imageCropStyle'];
  className?: string;
}

export const ChampagneImage: React.FC<ChampagneImageProps> = ({
  src,
  alt,
  cropStyle = 'studio-contain',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3EDE2] to-[#E9DFCE] p-6 text-center ${className}`}
      >
        <svg
          className="mb-3 h-10 w-10 text-[#B89246]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M9 3h6l-1 6c2.5 1.5 3.5 4 3.5 7v5h-11v-5c0-3 1-5.5 3.5-7L9 3Z" />
          <path d="M9 6h6" />
        </svg>
        <p className="font-serif text-base font-medium text-[#4A3525]">{alt}</p>
      </div>
    );
  }

  if (cropStyle === 'crop-bottom-caption') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-white ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-[126%] w-full object-contain object-top pt-3 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (cropStyle === 'crop-left-edge') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-white p-3 ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full scale-[1.07] -translate-x-[2.5%] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.1]"
        />
      </div>
    );
  }

  if (cropStyle === 'hero-pour') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#161412] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-[116%] w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (cropStyle === 'editorial-cover') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#161412] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out"
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-white p-4 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
};
