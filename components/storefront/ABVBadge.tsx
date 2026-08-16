'use client';

import React from 'react';
import { Flame } from 'lucide-react';
import { getAbvColor } from '@/lib/storefront/formatters';

interface ABVBadgeProps {
  abv: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ABVBadge: React.FC<ABVBadgeProps> = ({
  abv,
  size = 'md',
  showLabel = true,
}) => {
  const colorClass = getAbvColor(abv);

  let intensity = 'Ringan';
  if (abv === 0) intensity = 'Non-Alkohol';
  else if (abv <= 6) intensity = 'Mild / Low ABV';
  else if (abv <= 16) intensity = 'Medium / Wine & Soju';
  else if (abv <= 30) intensity = 'Strong Liqueur';
  else intensity = 'High Proof Spirits';

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5 font-bold',
  };

  return (
    <div
      title={`Kadar Alkohol: ${abv}% (${intensity})`}
      className={`inline-flex items-center gap-1 rounded-md border font-semibold tracking-wide ${colorClass} ${sizeClasses[size]}`}
    >
      <Flame className={size === 'sm' ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5'} />
      <span>{abv > 0 ? `${abv}% ABV` : '0% ABV'}</span>
      {showLabel && size === 'lg' && (
        <span className="opacity-75 font-normal text-xs ml-1">• {intensity}</span>
      )}
    </div>
  );
};
