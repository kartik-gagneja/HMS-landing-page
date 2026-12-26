export async function sendEnquiry(values) {
  const response = await fetch(import.meta.env.VITE_ENQUIRY_URL || '/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (response.status === 422 && result.errors) return result;
  // A static host may return its HTML fallback even for an unknown API route.
  if (!response.ok || !result.id) throw new Error('Submission unconfirmed');
  return result;
}
