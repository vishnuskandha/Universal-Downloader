import { useCallback, useEffect, useRef, useState } from 'react';
import { checkHealth } from './api';

// The free hosting plan puts the server to sleep when idle; the first request
// takes about a minute while it starts. Poll the health endpoint with backoff
// and expose a countdown so the UI can ask the visitor to wait.
export const EXPECTED_WAKE_SECONDS = 60;
const GIVE_UP_SECONDS = 150;

export default function useServerWake() {
  const [status, setStatus] = useState('checking'); // checking | waking | ready | failed
  const [elapsed, setElapsed] = useState(0);
  const runId = useRef(0);

  const run = useCallback(() => {
    const id = ++runId.current;
    const startedAt = Date.now();
    let delay = 2000;

    const tick = setInterval(() => {
      if (runId.current !== id) return clearInterval(tick);
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);

    const attempt = async () => {
      if (runId.current !== id) return;
      try {
        if (await checkHealth()) {
          clearInterval(tick);
          if (runId.current === id) setStatus('ready');
          return;
        }
      } catch {
        // Server still asleep or starting; keep trying.
      }
      if (runId.current !== id) return;
      if ((Date.now() - startedAt) / 1000 >= GIVE_UP_SECONDS) {
        clearInterval(tick);
        setStatus('failed');
        return;
      }
      setStatus('waking');
      setTimeout(attempt, delay);
      delay = Math.min(delay * 1.5, 8000);
    };

    attempt();
  }, []);

  const retry = useCallback(() => {
    setStatus('checking');
    setElapsed(0);
    run();
  }, [run]);

  useEffect(() => {
    run();
    return () => { runId.current += 1; };
  }, [run]);

  return { status, elapsed, ready: status === 'ready', retry };
}
