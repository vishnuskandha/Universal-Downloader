import { useEffect, useState } from 'react';

// The animated WebGL background is only worth its cost on a desktop-class screen
// with a mouse. Phones, tablets and anyone who asked for reduced motion get the
// static gradient from index.css instead.
const QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function matches() {
  return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(QUERY).matches;
}

export default function useRichBackground() {
  const [enabled, setEnabled] = useState(matches);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(QUERY);
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return enabled;
}
