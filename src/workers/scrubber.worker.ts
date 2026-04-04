import { scrubPII, ScrubberOptions } from '../lib/scrubber';

self.addEventListener('message', (event: MessageEvent) => {
  const { text, options, jobId } = event.data as { 
    text: string; 
    options: ScrubberOptions; 
    jobId: string 
  };

  try {
    const result = scrubPII(text, options);
    self.postMessage({
      type: 'SUCCESS',
      jobId,
      sanitized: result.sanitized,
      secrets: result.secrets
    });
  } catch (error: any) {
    self.postMessage({ type: 'ERROR', jobId, error: error.message });
  }
});