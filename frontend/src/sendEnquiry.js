import { useRef } from 'react';

// A lost response should not generate a second enquiry or a second notification.
export function useEnquirySubmission() {
  const pending = useRef(null);
  return async function sendEnquiry(values) {
    const payload = JSON.stringify(values);
    if (pending.current?.payload !== payload) {
      pending.current = { payload, requestId: crypto.randomUUID() };
    }
    const response = await fetch(import.meta.env.VITE_ENQUIRY_URL || '/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, requestId: pending.current.requestId }),
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 429) {
      return { error: 'Too many enquiries. Please try again in 10 minutes.' };
    }
    const result = await response.json();
    if (response.status === 422 && result.errors) return result;
    if (!response.ok || !result.id) throw new Error('Submission unconfirmed');
    pending.current = null;
    return result;
  };
}
