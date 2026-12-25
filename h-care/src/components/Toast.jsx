import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'success', duration = 3200, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(t);
  }, [message, duration, onClose]);

  const config = {
    success: {
      icon: CheckCircle2,
      accent: 'text-[#42BE8C]',
      bgIcon: 'bg-emerald-500/15',
      bar: 'bg-[#42BE8C]',
    },
    error: {
      icon: AlertCircle,
      accent: 'text-rose-400',
      bgIcon: 'bg-rose-500/15',
      bar: 'bg-rose-400',
    },
    info: {
      icon: Info,
      accent: 'text-amber-300',
      bgIcon: 'bg-amber-400/15',
      bar: 'bg-amber-300',
    },
  };

  const c = config[type] || config.success;
  const Icon = c.icon;

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="fixed bottom-6 right-6 z-[100] min-w-[290px] max-w-sm rounded-2xl bg-[#0B1F18]/95 backdrop-blur-xl text-white border border-white/12 shadow-[0_24px_60px_-15px_rgba(7,26,20,0.5)] overflow-hidden"
        >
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
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: duration / 1000, ease: 'linear' }}
            className={`origin-left h-[2.5px] ${c.bar}`}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
