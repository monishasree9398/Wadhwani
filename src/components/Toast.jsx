import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const isInfo = toast.type === 'info';
        return (
          <div
            key={toast.id}
            className="pointer-events-auto animate-fade-in flex items-start gap-3 rounded-md border border-[#1E3E68] bg-[#0B1B30] px-4 py-3 text-white shadow-lg"
          >
            {isInfo ? (
              <Info className="h-4 w-4 text-[#F2C94C] mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-[#F2C94C] mt-0.5 shrink-0" />
            )}
            <p className="text-sm leading-snug text-[#F0F4F8] flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[#8EA2BD] hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
