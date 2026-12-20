import React from 'react';
import { APP_CONFIG } from '../config/appConfig';

export default function BrandMark({ light = false, showTag = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
          light
            ? 'bg-[#F2C94C] border-[#F2C94C] text-[#0B1B30]'
            : 'bg-[#142B4A] border-[#0B1B30] text-[#F2C94C]'
        }`}
      >
        {/* Clean technical caliper / drafting emblem */}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1">
          <path d="M5 19V7l7-3 7 3v12" strokeLinecap="square" />
          <path d="M9 19v-6h6v6" strokeLinecap="square" />
          <circle cx="12" cy="9" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold tracking-tight ${
            light ? 'text-white' : 'text-[#0B1B30]'
          }`}
        >
          {APP_CONFIG.name}
        </span>
        {showTag && (
          <span
            className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.08em] ${
              light ? 'text-[#B5C3D6]' : 'text-[#758195]'
            }`}
          >
            Engineering Verification
          </span>
        )}
      </div>
    </div>
  );
}
