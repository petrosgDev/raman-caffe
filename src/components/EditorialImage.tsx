/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import BrandMark from './BrandMark';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export default function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#151311] ${containerClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1C1814] via-[#13110F] to-[#090807]">
          <BrandMark size={36} className="text-zinc-200 mb-3" />
          <span className="font-display text-sm text-zinc-200 tracking-tight">
            {fallbackTitle || alt}
          </span>
          <span className="text-xs text-zinc-500 mt-1">Raman Cafe · Debre Birhan</span>
        </div>
      )}
    </div>
  );
}
