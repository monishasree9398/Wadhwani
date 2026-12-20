import React from 'react';
import { Info } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

export default function DemoNoticeBanner({ compact = false }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-md border border-[#E6D9A5] bg-[#FCF9EC] text-[#5A490D] ${
        compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-xs'
      }`}
    >
      <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#9B7A0B]" />
      <p className="leading-relaxed">
        <span className="font-semibold">Demo Prototype:</span> {APP_CONFIG.demoDisclaimer}
      </p>
    </div>
  );
}
