import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastState {
  title: string;
  detail?: string;
}

export function ToastViewport() {
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    const handleToast = (event: Event) => {
      const customEvent = event as CustomEvent<ToastState>;
      setToast(customEvent.detail);
    };

    window.addEventListener('personal-os:toast', handleToast);
    return () => window.removeEventListener('personal-os:toast', handleToast);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.32 }}
          className="fixed right-4 top-4 z-50 max-w-sm rounded-[1.5rem] border border-ember-400/25 bg-black/80 p-4 shadow-glow backdrop-blur-2xl"
          role="status"
        >
          <div className="flex gap-3">
            <CheckCircle2 className="mt-0.5 text-ember-300" size={20} />
            <div>
              <p className="font-semibold text-bone">{toast.title}</p>
              {toast.detail ? <p className="mt-1 text-sm text-bone/55">{toast.detail}</p> : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
