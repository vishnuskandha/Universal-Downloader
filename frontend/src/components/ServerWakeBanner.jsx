import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Loader2 } from 'lucide-react';
import { EXPECTED_WAKE_SECONDS } from '../useServerWake';

export default function ServerWakeBanner({ status, elapsed, onRetry }) {
  const show = status === 'waking' || status === 'failed';
  const remaining = Math.max(EXPECTED_WAKE_SECONDS - elapsed, 0);
  const progress = Math.min(elapsed / EXPECTED_WAKE_SECONDS, 0.97) * 100;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          role="status"
          aria-live="polite"
          className="w-full p-4 rounded-2xl border backdrop-blur-md text-sm border-amber-400/30 bg-amber-400/10 text-amber-200"
        >
          {status === 'waking' ? (
            <>
              <div className="flex items-center gap-3">
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <p className="font-medium">
                  {remaining > 0
                    ? `Server is waking up, about ${remaining}s left. Downloads unlock automatically.`
                    : 'Almost there, the server is finishing startup...'}
                </p>
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-amber-300 transition-[width] duration-1000 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3 text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <p className="font-medium flex-1">The server didn't start. Please try again in a moment.</p>
              <button
                type="button"
                onClick={onRetry}
                className="px-3 py-1 rounded-lg border border-red-300/40 hover:bg-red-300/10"
              >
                Retry
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
