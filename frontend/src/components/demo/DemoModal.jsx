import { useState } from 'react';
import './DemoModal.css';

// The two-step preview is separate from the enquiry form that submits to the server.
export default function DemoModal({ closeDemo, form, update }) {
  const [demoStep, setDemoStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="demo-modal">
        <button className="close-modal" onClick={closeDemo}>
          ×
        </button>
        {submitted ? (
          <div className="success-state">
            <div className="success-icon">✓</div>
            <span className="section-kicker">YOU'RE ALL SET</span>
            <h2>
              We'll be in touch,
              <br />
              <em>{form.name || 'soon'}.</em>
            </h2>
            <p>
              Thanks for your interest in HMS. Our team will reach out to schedule your personalised
              demo.
            </p>
            <button className="button button-dark" onClick={closeDemo}>
              Back to HMS <span>↗</span>
            </button>
          </div>
        ) : (
          <>
            <div className="modal-aside">
              <span className="brand-mark">H</span>
              <span className="modal-step">STEP {demoStep} OF 2</span>
              <div>
                <h3>
                  See what calm
                  <br />
                  <em>looks like.</em>
                </h3>
                <p>Tell us a little about your hotel and we'll tailor the demo to you.</p>
              </div>
              <span className="modal-aside-foot">HMS / DEMO REQUEST</span>
            </div>
            <div className="modal-form">
              <div className="form-progress">
                <i className={demoStep >= 1 ? 'done' : ''} />
                <i className={demoStep >= 2 ? 'done' : ''} />
              </div>
              <span className="section-kicker">
                {demoStep === 1 ? 'A LITTLE ABOUT YOU' : 'A LITTLE ABOUT YOUR HOTEL'}
              </span>
              <h2>
                {demoStep === 1
                  ? 'Let’s get to know<br />each other.'
                  : 'Tell us about<br />your property.'}
              </h2>
              {demoStep === 1 ? (
                <div className="form-fields">
                  <label>
                    Your name
                    <input value={form.name} onChange={update('name')} placeholder="e.g. Arjun Mehta" />
                  </label>
                  <label>
                    Work email
                    <input
                      value={form.email}
                      onChange={update('email')}
                      type="email"
                      placeholder="you@yourhotel.com"
                    />
                  </label>
                  <label>
                    Phone number <span className="optional">optional</span>
                    <input value={form.phone} onChange={update('phone')} placeholder="+91 00000 00000" />
                  </label>
                </div>
              ) : (
                <div className="form-fields">
                  <label>
                    Property name
                    <input
                      value={form.property}
                      onChange={update('property')}
                      placeholder="e.g. The Fern House"
                    />
                  </label>
                  <label>
                    How many rooms?
                    <select value={form.rooms} onChange={update('rooms')}>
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
                  <button className="back-button" onClick={() => setDemoStep(1)}>
                    ← Back
                  </button>
                )}
                <button
                  className="button button-dark"
                  onClick={() => (demoStep === 1 ? setDemoStep(2) : setSubmitted(true))}
                >
                  {demoStep === 1 ? 'Next step' : 'Request my demo'} <span>↗</span>
                </button>
              </div>
              <small className="privacy-note">By continuing, you agree to our privacy policy.</small>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
