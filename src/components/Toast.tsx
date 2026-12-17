import React from 'react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast } = useStore();

  const Icon =
    toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? XCircle : Info;
  const colorClass =
    toast.type === 'success'
      ? 'bg-emerald-500/15 text-emerald-400'
      : toast.type === 'error'
        ? 'bg-rose-500/15 text-rose-400'
        : 'bg-[#7c3aed]/20 text-[#9d5cf6]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-4 left-4 z-[9999] flex items-center gap-3 rounded-2xl border border-[#2a2a38] bg-[#16161f]/95 px-4 py-3.5 shadow-2xl backdrop-blur-md transition-all duration-200 sm:right-auto sm:left-6 sm:max-w-sm ${
        toast.visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-12 opacity-0'
      }`}
    >
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${colorClass}`}>
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-xs font-medium leading-relaxed text-[#f1f1f8]">{toast.message}</span>
    </div>
  );
};
