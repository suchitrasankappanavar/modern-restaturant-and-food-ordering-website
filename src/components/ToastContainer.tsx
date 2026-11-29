import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#171717] dark:bg-[#2A2927] text-[#F8F3EA] border border-white/15 shadow-lg text-sm"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {toast.tone === 'success' && <CheckCircle2 className="w-4 h-4 text-[#8FB99B] shrink-0" />}
            {toast.tone === 'error' && <AlertCircle className="w-4 h-4 text-[#D97745] shrink-0" />}
            {toast.tone === 'info' && <Info className="w-4 h-4 text-[#F8F3EA]/80 shrink-0" />}
            <span className="truncate">{toast.text}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="p-1 text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
