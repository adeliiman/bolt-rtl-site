import React, { useState } from 'react';
import { Headphones } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductVisualProps {
  product: Pick<Product, 'name' | 'image' | 'visualKind' | 'category'>;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ product, className = 'w-full h-full' }) => {
  const [failed, setFailed] = useState(false);

  if (product.visualKind && product.visualKind !== 'photo') {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#171724] via-[#12121b] to-[#0b0b12] ${className}`}>
        <div
          className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full opacity-40 blur-2xl"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)' }}
        />
        <StudioVectorHardware kind={product.visualKind} />
      </div>
    );
  }

  if (failed || !product.image) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#191926] to-[#101018] p-4 text-center ${className}`}>
        <Headphones className="h-10 w-10 text-[#9d5cf6]" />
        <span className="text-xs font-medium text-[#9898b4]">{product.name}</span>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover transition-transform duration-300 ${className}`}
    />
  );
};

const StudioVectorHardware: React.FC<{ kind: NonNullable<Product['visualKind']> }> = ({ kind }) => {
  switch (kind) {
    case 'bassbox':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(124,58,237,0.35)]" aria-hidden="true">
          <defs>
            <linearGradient id="bbGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2b2b3d" />
              <stop offset="100%" stopColor="#12121a" />
            </linearGradient>
          </defs>
          <rect x="34" y="42" width="152" height="78" rx="18" fill="url(#bbGrad)" stroke="#3d3d56" strokeWidth="2" />
          <circle cx="78" cy="81" r="24" fill="#0d0d14" stroke="#7c3aed" strokeWidth="2.5" />
          <circle cx="78" cy="81" r="10" fill="#1e1b2e" stroke="#9d5cf6" strokeWidth="1.5" />
          <circle cx="142" cy="81" r="24" fill="#0d0d14" stroke="#06b6d4" strokeWidth="2.5" />
          <circle cx="142" cy="81" r="10" fill="#16222c" stroke="#06b6d4" strokeWidth="1.5" />
          <rect x="92" y="34" width="36" height="8" rx="4" fill="#2e2e42" />
        </svg>
      );
    case 'airbud':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(6,182,212,0.28)]" aria-hidden="true">
          <rect x="66" y="42" width="88" height="76" rx="26" fill="#1a1a27" stroke="#3a3a52" strokeWidth="2" />
          <path d="M66 72 H154" stroke="#2c2c40" strokeWidth="2" />
          <circle cx="110" cy="88" r="3" fill="#06b6d4" />
          <circle cx="92" cy="60" r="11" fill="#0f0f17" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="128" cy="60" r="11" fill="#0f0f17" stroke="#7c3aed" strokeWidth="2" />
        </svg>
      );
    case 'charger':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(124,58,237,0.3)]" aria-hidden="true">
          <ellipse cx="110" cy="96" rx="56" ry="22" fill="#181825" stroke="#3d3d56" strokeWidth="2" />
          <ellipse cx="110" cy="90" rx="52" ry="18" fill="#212132" stroke="#7c3aed" strokeWidth="1.5" />
          <ellipse cx="110" cy="90" rx="22" ry="8" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M110 82 L106 90 H112 L108 98" stroke="#9d5cf6" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'anc-headphone':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(124,58,237,0.38)]" aria-hidden="true">
          <path d="M62 84 C62 42, 158 42, 158 84" fill="none" stroke="#3a3a52" strokeWidth="10" strokeLinecap="round" />
          <path d="M68 82 C68 48, 152 48, 152 82" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" />
          <rect x="46" y="76" width="24" height="44" rx="12" fill="#181826" stroke="#9d5cf6" strokeWidth="2" />
          <rect x="150" y="76" width="24" height="44" rx="12" fill="#181826" stroke="#9d5cf6" strokeWidth="2" />
        </svg>
      );
    case 'mini-speaker':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(6,182,212,0.28)]" aria-hidden="true">
          <circle cx="110" cy="84" r="38" fill="#1a1a28" stroke="#3d3d56" strokeWidth="2.5" />
          <circle cx="110" cy="84" r="24" fill="#11111a" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="110" cy="84" r="8" fill="#06b6d4" opacity="0.85" />
          <path d="M96 46 C96 34, 124 34, 124 46" fill="none" stroke="#6c6c84" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cable':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(124,58,237,0.25)]" aria-hidden="true">
          <circle cx="110" cy="78" r="36" fill="none" stroke="#2c2c40" strokeWidth="8" />
          <circle cx="110" cy="78" r="36" fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="6 6" />
          <rect x="64" y="108" width="26" height="12" rx="3" fill="#252538" stroke="#9d5cf6" strokeWidth="1.5" />
          <rect x="130" y="108" width="26" height="12" rx="3" fill="#252538" stroke="#06b6d4" strokeWidth="1.5" />
        </svg>
      );
    case 'stand':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-[0_14px_24px_rgba(124,58,237,0.3)]" aria-hidden="true">
          <rect x="68" y="122" width="84" height="10" rx="5" fill="#242436" stroke="#454564" strokeWidth="1.5" />
          <rect x="106" y="42" width="8" height="82" rx="3" fill="#2d2d44" />
          <path d="M84 42 C84 32, 136 32, 136 42" fill="none" stroke="#9d5cf6" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
};
