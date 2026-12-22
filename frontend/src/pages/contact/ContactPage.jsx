import { useRef, useState } from 'react';
import StoryFilm from '../../components/media/StoryFilm';
import { enquiryTypes, validateEnquiry } from '../../enquiryValidation.mjs';
import './ContactPage.css';

import { email, phone, address, hours, socials } from '../../config/contactDetails';

function ContactDetails() {
  return (
    <div className="reach-details">
      {email && <a href={'mailto:' + email}>{email}</a>}
      {phone && <a href={'tel:' + phone.replace(/[^+0-9]/g, '')}>{phone}</a>}
      {hours && (
        <p>
          <strong>Business hours</strong>
          {hours}
        </p>
      )}
      {socials.length > 0 && (
        <nav aria-label="Social media">
          {socials.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              {name} ↗
            </a>
          ))}
        </nav>
      )}
      {address && (
        <>
          <address>{address}</address>
          <iframe
            title="StayMatrix office location"
            loading="lazy"
            referrerPolicy="no-referrer"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
          />
        </>
      )}
    </div>
  );
}

const fields = [
  { name: 'hotelName', label: 'Hotel name', autoComplete: 'organization', maxLength: 120 },
  { name: 'email', label: 'Business email', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', maxLength: 30 },
  { name: 'type', label: 'Enquiry type' },
  { name: 'message', label: 'Message', maxLength: 3000 },
];

function EnquiryForm({ formRef }) {
  const initialType =
    new URLSearchParams(location.search).get('type') === 'demo' ? 'Request a demo' : '';
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function showErrors(form, issues) {
    setErrors(issues);
    form.elements.namedItem(Object.keys(issues)[0])?.focus();
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const issues = validateEnquiry(values);
    setFeedback(null);
    if (Object.keys(issues).length) return showErrors(form, issues);

    setSending(true);
    try {
      const response = await fetch(import.meta.env.VITE_ENQUIRY_URL || '/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (response.status === 422 && result.errors) return showErrors(form, result.errors);
      // A static host may return its HTML fallback even for an unknown API route.
      if (!response.ok || !result.id) throw new Error('Submission unconfirmed');
      form.reset();
      setErrors({});
      setFeedback({
        success: true,
        text: 'Thank you. Your enquiry has been received. Reference: ' + result.id,
      });
    } catch {
      setFeedback({
        success: false,
        text: 'We couldn’t confirm delivery. Your details are still here. Please try again.',
      });
    } finally {
      setSending(false);
    }
  }

  function clearFeedback(event) {
    const name = event.target.name;
    if (errors[name]) setErrors((current) => ({ ...current, [name]: null }));
    setFeedback(null);
  }

  return (
    <form
      ref={formRef}
      id="enquiry"
      className="reach-form"
      noValidate
      onSubmit={submit}
      onChange={clearFeedback}
      aria-busy={sending}
      aria-labelledby="enquiry-heading"
    >
      <h2 id="enquiry-heading">Send an enquiry</h2>
      <p>All fields are required.</p>
      <div className="reach-fields">
        {fields.map(({ name, label, ...attributes }) => {
          const control = {
            name,
            id: 'reach-' + name,
            required: true,
            ...attributes,
            'aria-invalid': Boolean(errors[name]),
            'aria-describedby': errors[name] ? name + '-error' : undefined,
          };
          return (
            <div key={name}>
              <label htmlFor={control.id}>{label}</label>
              {name === 'type' ? (
                <select {...control} defaultValue={initialType} disabled={sending}>
                  <option value="" disabled>
                    Select a topic
                  </option>
                  {enquiryTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              ) : name === 'message' ? (
                <textarea
                  {...control}
                  rows={5}
                  readOnly={sending}
                  placeholder="What would you like to discuss?"
                />
              ) : (
                <input {...control} readOnly={sending} />
              )}
              {errors[name] && <small id={name + '-error'}>{errors[name]}</small>}
            </div>
          );
        })}
      </div>
      <button disabled={sending}>
        {sending ? 'Sending…' : 'Send enquiry'} <span aria-hidden="true">↗</span>
      </button>
      {feedback && (
        <p className="reach-feedback" role={feedback.success ? 'status' : 'alert'}>
          {feedback.text}
        </p>
      )}
    </form>
  );
}

export default function ContactPage({ reduceMotion }) {
  const form = useRef(null);
  function requestDemo() {
    const topic = form.current.elements.namedItem('type');
    topic.value = 'Request a demo';
    topic.dispatchEvent(new Event('change', { bubbles: true }));
    form.current.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
    form.current.elements.namedItem('hotelName').focus({ preventScroll: true });
  }

  return (
    <main className="reach-page">
      <section className="reach-hero story-film">
        <StoryFilm source="/stays/lobby" reduceMotion={reduceMotion} priority />
        <div>
          <p className="reach-caption">Contact StayMatrix</p>
          <h1>
            Let’s talk about
            <br />
            <em>your hotel.</em>
          </h1>
          <p>
            Planning a new opening, comparing software or looking for help with StayMatrix? Tell us what
            you need.
          </p>
        </div>
      </section>
      <section className="reach-body">
        <div className="reach-intro" data-reveal>
          <p className="reach-caption">Get in touch</p>
          <h2>How can we help?</h2>
          <p>
            For a product walkthrough, share your room count and a task you’d like to see. For support,
            include the screen name and what happened. Please leave out passwords and guest details.
          </p>
          <ContactDetails />
          <a href="/faq">
            Browse frequently asked questions <span aria-hidden="true">↗</span>
          </a>
        </div>
        <EnquiryForm formRef={form} />
      </section>
      <section className="reach-demo" data-reveal>
        <img src="/stays/5157828.webp" alt="A light-filled hotel reception lounge" loading="lazy" />
        <div>
          <p className="reach-caption">A guided walkthrough</p>
          <h2>
            See StayMatrix <em>in action.</em>
          </h2>
          <p>
            Choose a workflow, from a group arrival to the evening handover, and request a demo tailored
            to your property.
          </p>
          <button onClick={requestDemo}>
            Request a Demo <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}
