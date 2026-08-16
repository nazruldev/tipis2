'use client';

import React from 'react';
import Image from 'next/image';

interface Tipis2LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

const sizeClass = {
  sm: 'h-6 sm:h-7 w-auto max-w-[7.25rem] sm:max-w-none',
  md: 'h-8 sm:h-11 w-auto max-w-[9.75rem] sm:max-w-none',
  lg: 'h-10 sm:h-16 w-auto max-w-[12rem] sm:max-w-none',
};

export const Tipis2Logo: React.FC<Tipis2LogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
}) => {
  return (
    <div className={`inline-flex flex-col min-w-0 ${className}`}>
      <Image
        src="/brand/tipis2-logo.png"
        alt="tipis2"
        width={600}
        height={169}
        className={`${sizeClass[size]} object-contain object-left select-none`}
        priority
      />
      {showTagline && (
        <span className="hidden sm:block text-[9px] tracking-[0.28em] uppercase text-[#C5A059] font-medium pl-1 mt-0.5">
          Curated Spirits & Cold Delivery
        </span>
      )}
    </div>
  );
};
