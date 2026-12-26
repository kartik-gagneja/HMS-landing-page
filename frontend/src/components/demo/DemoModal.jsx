import { useState } from 'react';
import './DemoModal.css';

import { useEnquirySubmission } from '../../sendEnquiry';
import { validateEnquiry } from '../../enquiryValidation.mjs';

export default function DemoModal({ closeDemo, form, update }) {
  const sendEnquiry = useEnquirySubmission();
  const [demoStep, setDemoStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const values = {
      hotelName: form.property,
      contactName: form.name,
      rooms: form.rooms,
      website: event.currentTarget.elements.website.value,
      phone: form.phone,
      email: form.email,
      type: 'Request a demo',
      message: 'Demo requested by ' + form.name.trim() + ' for ' + form.rooms + '.',
    };
    const issues = validateEnquiry(values);
    setError('');
    if (demoStep === 1) {
      if (issues.contactName) return setError(issues.contactName);
      if (issues.email || issues.phone) return setError(issues.email || issues.phone);
      return setDemoStep(2);
    }
    if (issues.hotelName || issues.rooms) return setError(issues.hotelName || issues.rooms);
    setSending(true);
    try {
      const result = await sendEnquiry(values);
      if (result.error) return setError(result.error);
      if (result.errors) return setError(Object.values(result.errors)[0]);
      setSubmitted(result.id);
    } catch {
      setError('We could not confirm your request. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="demo-modal">
        <button aria-label="Close demo request" className="close-modal" onClick={closeDemo}>
          ×
        </button>
        {submitted ? (
          <div className="success-state">
            <div className="success-icon">✓</div>
            <span className="section-kicker">You're All Set</span>
            <h2>
              We'll be in touch,
              <br />
              <em>{form.name || 'soon'}.</em>
            </h2>
            <p>
              Thanks for your interest in StayMatrix. Our team will reach out to schedule your personalised
              demo.
            </p>
            <p role="status" style={{ overflowWrap: 'anywhere' }}>Reference: {submitted}</p>
            <button className="button button-dark" onClick={closeDemo}>
              Back to StayMatrix <span>↗</span>
            </button>
          </div>
        ) : (
          <>
            <div className="modal-aside">
              <span className="brand-mark">H</span>
              <span className="modal-step">Step {demoStep} Of 2</span>
              <div>
                <h3>
                  See what calm
                  <br />
                  <em>looks like.</em>
                </h3>
                <p>Tell us a little about your hotel and we'll tailor the demo to you.</p>
              </div>
              <span className="modal-aside-foot">StayMatrix / Demo Request</span>
            </div>
            <form noValidate className="modal-form" onSubmit={submit}>
              <input hidden name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
              <div className="form-progress">
                <i className={demoStep >= 1 ? 'done' : ''} />
                <i className={demoStep >= 2 ? 'done' : ''} />
              </div>
              <span className="section-kicker">
                {demoStep === 1 ? 'A Little About You' : 'A Little About Your Hotel'}
              </span>
              <h2>
                {demoStep === 1
                  ? 'Let’s get to know each other.'
                  : 'Tell us about your property.'}
              </h2>
              {demoStep === 1 ? (
                <div className="form-fields">
                  <label>
                    Your name
                    <input required maxLength={100} value={form.name} onChange={update('name')} placeholder="e.g. Arjun Mehta" />
                  </label>
                  <label>
                    Work email
                    <input
                      value={form.email}
                      onChange={update('email')}
                      required maxLength={254} type="email"
                      placeholder="you@yourhotel.com"
                    />
                  </label>
                  <label>
                    Phone number
                    <input required type="tel" maxLength={30} value={form.phone} onChange={update('phone')} placeholder="+91 00000 00000" />
                  </label>
                </div>
              ) : (
                <div className="form-fields">
                  <label>
                    Property name
                    <input
                      required readOnly={sending} maxLength={120} value={form.property}
                      onChange={update('property')}
                      placeholder="e.g. The Fern House"
                    />
                  </label>
                  <label>
                    How many rooms?
                    <select disabled={sending} value={form.rooms} onChange={update('rooms')}>
                      <option>1–25 rooms</option>
                      <option>26–75 rooms</option>
                      <option>76–150 rooms</option>
                      <option>150+ rooms</option>
                    </select>
                  </label>
                </div>
              )}
              <div className="form-actions">
                {demoStep === 2 && (
                  <button type="button" disabled={sending} className="back-button" onClick={() => { setError(''); setDemoStep(1); }}>
                    ← Back
                  </button>
                )}
                <button
                  className="button button-dark"
                  type="submit" disabled={sending}
                >
                  {demoStep === 1 ? 'Next step' : sending ? 'Sending...' : 'Request my demo'} <span>↗</span>
                </button>
              </div>
              {error && <p role="alert">{error}</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
