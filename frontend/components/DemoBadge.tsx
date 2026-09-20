import React from 'react';

interface DemoBadgeProps {
  label?: string;
  size?: 'sm' | 'md';
  variant?: 'subtle' | 'gold' | 'outline';
}

export const DemoBadge: React.FC<DemoBadgeProps> = ({
  label = 'DEMO PRODUCT',
  size = 'sm',
  variant = 'subtle',
}) => {
  const sizeClasses = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  const variantClasses = {
    subtle: 'bg-neutral-100 text-neutral-600 border border-neutral-200/80',
    gold: 'bg-[#C5A880]/15 text-[#8F6C3E] border border-[#C5A880]/40 font-medium',
    outline: 'border border-neutral-300 text-neutral-500 bg-white/80',
  }[variant];

  return (
    <span
      className={`inline-flex items-center rounded-full uppercase tracking-wider font-semibold select-none ${sizeClasses} ${variantClasses}`}
      title="This product is for style reference only. No real e-commerce link."
    >
      {label}
    </span>
  );
};
