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
    subtle: 'bg-slate-800/80 text-slate-300 border border-white/10 backdrop-blur-xs',
    gold: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)] font-medium',
    outline: 'border border-cyan-500/40 text-cyan-400 bg-cyan-950/20 backdrop-blur-xs',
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
