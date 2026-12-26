import { useRef, useState } from 'react';
import { phone } from '../config/contactDetails';
import './Assistant.css';

const number = (import.meta.env.VITE_WHATSAPP_NUMBER || phone || '').replace(/[ +().-]/g, '');
const whatsapp = /^[1-9]\d{6,14}$/.test(number) && 'https://wa.me/' + number;
const topics = [
  ['Request a demo', /demo|tour|trial/, 'Tell us your room count and which workflows you’d like to see.'],
  ['Pricing', /cost|price|pricing|plan|quote/, 'Include your property count and room count so the team can prepare a quote.'],
  ['Technical support', /help|support|issue|error|login/, 'Describe what happened and which screen you were using. Please leave out guest details and passwords.'],
  ['Product enquiry', /product|feature|booking|reservation|payment|room/, 'StayMatrix connects reservations, reception, housekeeping and billing. Which workflow would you like to explore?'],
];

export default function Assistant({ openDemo }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [topic, setTopic] = useState(null);
  const trigger = useRef(null);

  function ask(text) {
    setQuestion(text);
    setTopic(topics.find(([, pattern]) => pattern.test(text.toLowerCase())) || [
      'Product enquiry', null, 'I can help with demos, pricing, features and support. Send this question to our team for more detail.',
    ]);
  }

  function close() {
    setOpen(false);
    trigger.current.focus();
  }

  function enquire() {
    close();
    if (topic === topics[0]) return openDemo();
    const message = topics.some(([title]) => title === question) ? '' : question;
    const form = document.getElementById('enquiry');
    if (!form) {
      // Keep typed questions out of URLs and access logs.
      try {
        sessionStorage.setItem('staymatrix-question', JSON.stringify([topic[0], message]));
      } catch {
        // Storage may be disabled. The form is still accessible.
      }
      location.assign('/contact#enquiry');
      return;
    }
    form.elements.type.value = topic[0];
    form.elements.message.value ||= message;
    form.elements.type.dispatchEvent(new Event('change', { bubbles: true }));
    form.scrollIntoView();
    form.elements.hotelName.focus({ preventScroll: true });
  }

  return (
    <aside className="sm-assistant" aria-label="StayMatrix help" onKeyDown={e => {
      if (open && e.key === 'Escape') close();
    }}>
      {open && (
        <section id="sm-chat">
          <button autoFocus className="sm-dismiss" onClick={close} aria-label="Close chat">×</button>
          <strong>StayMatrix assistant</strong>
          <p>How can I help with your hotel?</p>
          {topics.map(([title]) => (
            <button key={title} onClick={() => ask(title)}>{title}</button>
          ))}
          <form onSubmit={e => {
            e.preventDefault();
            const input = e.currentTarget.elements.query;
            if (input.value.trim()) ask(input.value.trim());
            input.value = '';
          }}>
            <input name="query" aria-label="Your question" placeholder="Ask a question" maxLength={500} />
            <button>Ask</button>
          </form>
          <div aria-live="polite">
            {topic && <>
              <p><b>{question}</b></p>
              <p>{topic[2]}</p>
              <button onClick={enquire}>{topic === topics[0] ? 'Request demo' : 'Open enquiry form'} ↗</button>
            </>}
          </div>
        </section>
      )}
      {whatsapp && <a href={whatsapp + '?text=' + encodeURIComponent('Hello StayMatrix, ' + (question || 'I have a hotel enquiry.'))}
        target="_blank" rel="noopener noreferrer" aria-label="Message StayMatrix on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 17a10 10 0 1 1 3 3l-5 2Z" />
          <path fill="currentColor" stroke="none" d="M8 6q1-1 2 2l1 2-1.5 1.5q1 2 4 3l1.5-2 3 1.5q1 4-4 3Q8 15 7 9q0-2 1-3" />
        </svg>
      </a>}
      <button ref={trigger} aria-label="StayMatrix chat" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M3 4h18v14H9l-6 4zM7 9h10M7 13h6" />
        </svg>
      </button>
    </aside>
  );
}
