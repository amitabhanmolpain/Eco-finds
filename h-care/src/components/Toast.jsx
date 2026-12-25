import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', duration = 3000, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(t);
  }, [message, duration, onClose]);

  if (!message) return null;

  const config = {
    success: { icon: CheckCircle2, accent: 'text-[#42BE8C]', bgIcon: 'bg-emerald-500/15' },
    error: { icon: AlertCircle, accent: 'text-rose-400', bgIcon: 'bg-rose-500/15' },
    info: { icon: Info, accent: 'text-amber-300', bgIcon: 'bg-amber-400/15' },
  };

  const c = config[type] || config.success;
  const Icon = c.icon;

  return (
    <div className="fixed bottom-6 right-6 z-[100] min-w-[280px] max-w-sm rounded-2xl bg-[#0B1F18] text-white border border-white/12 shadow-elevated">
      <div className="px-4 py-3.5 flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl ${c.bgIcon} flex items-center justify-center shrink-0`}>
          <Icon size={18} className={c.accent} />
        </div>
        <span className="flex-1 text-sm font-semibold leading-snug text-white/95">
          {message}
        </span>
        <button
          type="button"
          onClick={() => onClose && onClose()}
          aria-label="Close notification"
          className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors shrink-0"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
