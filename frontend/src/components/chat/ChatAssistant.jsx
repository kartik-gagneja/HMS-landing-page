import { ArrowUpRight, X, MessageCircleMore, MessagesSquare } from 'lucide-react';
import { useRef, useState } from 'react';
import { phone } from '../../config/contactDetails';
import './ChatAssistant.css';

const number = (import.meta.env.VITE_WHATSAPP_NUMBER || phone || '').replace(/[ +().-]/g, '');
const whatsapp = /^[1-9]\d{6,14}$/.test(number) && 'https://wa.me/' + number;
const topics = [
  ['Request a demo', /demo|tour|trial/, 'Tell us your room count and which workflows you’d like to see'],
  ['Pricing', /cost|price|pricing|plan|quote/, 'Include your property count and room count so the team can prepare a quote'],
  ['Technical support', /help|support|issue|error|login/, 'Describe what happened and which screen you were using\nPlease leave out guest details and passwords'],
  ['Product enquiry', /product|feature|booking|reservation|payment|room/, 'StayMatrix connects reservations, reception, housekeeping and billing\nWhich workflow would you like to explore?'],
];

export default function ChatAssistant({ selectTopic }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [topic, setTopic] = useState(null);
  const trigger = useRef(null);

  // Pehla matching topic hi tay karta hai ki form mein kya select hoga.
  function ask(text) {
    setQuestion(text);
    setTopic(topics.find(([, pattern]) => pattern.test(text.toLowerCase())) || [
      'Product enquiry', null, 'I can help with demos, pricing, features and support\nSend this question to our team for more detail',
    ]);
  }

  function close() {
    setOpen(false);
    trigger.current.focus();
  }

  function enquire() {
    close();
    const message = topics.some(([title]) => title === question) ? '' : question;
    if (selectTopic) return selectTopic(topic[0], message);
    // Sawaal URL aur server logs mein na aaye, isliye use isi tab mein rakho.
    try {
<<<<<<< HEAD
      localStorage.setItem('staymatrix-question', JSON.stringify([topic[0], message]));
=======
      sessionStorage.setItem('staymatrix-question', JSON.stringify([topic[0], message]));
>>>>>>> origin/main
    } catch {
      // Storage band ho tab bhi visitor contact page khol sakta hai.
    }
    location.assign('/contact#enquiry');
  }

  return (
    <aside className="sm-assistant" aria-label="StayMatrix help" onKeyDown={e => {
      if (open && e.key === 'Escape') close();
    }}>
      {open && (
        <section id="sm-chat">
          <button autoFocus className="sm-dismiss" onClick={close} aria-label="Close chat"><X size={19} aria-hidden="true" /></button>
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
              <button onClick={enquire}>{topic === topics[0] ? 'Request demo' : 'Open enquiry form'} <ArrowUpRight size={18} aria-hidden="true" /></button>
            </>}
          </div>
        </section>
      )}
      {whatsapp && <a href={whatsapp + '?text=' + encodeURIComponent('Hello StayMatrix, ' + (question || 'I have a hotel enquiry'))}
        target="_blank" rel="noopener noreferrer" aria-label="Message StayMatrix on WhatsApp">
        <MessageCircleMore size={26} />
      </a>}
      <button ref={trigger} aria-label="StayMatrix chat" aria-expanded={open} onClick={() => setOpen(!open)}>
        <MessagesSquare size={25} />
      </button>
    </aside>
  );
}
