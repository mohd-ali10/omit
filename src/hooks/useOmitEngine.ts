import { useEffect, useRef, useState, useCallback } from 'react';
import { useSecretStore } from '../store/useSecretStore';
import { restorePII, DEFAULT_OPTIONS } from '../lib/scrubber';

export function useOmitEngine() {
  const workerRef = useRef<Worker | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { secrets, addSecrets } = useSecretStore();

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/scrubber.worker.ts', import.meta.url));
    return () => workerRef.current?.terminate();
  }, []);

  const scrubText = useCallback((text: string, options = DEFAULT_OPTIONS): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!workerRef.current) return reject("Engine offline");

      const jobId = crypto.randomUUID();
      setIsProcessing(true);

      const handleMessage = (event: MessageEvent) => {
        if (event.data.jobId === jobId) {
          setIsProcessing(false);
          workerRef.current?.removeEventListener('message', handleMessage);
          
          if (event.data.type === 'SUCCESS') {
            addSecrets(event.data.secrets);
            resolve(event.data.sanitized);
          } else {
            reject(event.data.error);
          }
        }
      };

      workerRef.current.addEventListener('message', handleMessage);
      workerRef.current.postMessage({ text, options, jobId });
    });
  }, [addSecrets]);

  const restoreText = useCallback((sanitizedText: string) => {
    return restorePII(sanitizedText, secrets);
  }, [secrets]);

  return { scrubText, restoreText, isProcessing };
}