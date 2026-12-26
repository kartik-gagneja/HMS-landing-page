import { useEffect, useState } from 'react';
import { useEnquirySubmission } from '../../sendEnquiry';
import { enquiryTypes, validateEnquiry } from '../../enquiryValidation.mjs';
import ContactIcon from './ContactIcon';

const fields = [
  { name: 'hotelName', label: 'Hotel Or Property Name', autoComplete: 'organization', maxLength: 120, placeholder: 'Your hotel name' },
  { name: 'type', label: 'Enquiry Type' },
  { name: 'email', label: 'Business Email', type: 'email', autoComplete: 'email', maxLength: 254, placeholder: 'you@hotel.com' },
  { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel', maxLength: 30, placeholder: '+91 98765 43210' },
  { name: 'message', label: 'Your Message', maxLength: 3000 },
];

export default function EnquiryForm({ formRef }) {
  const sendEnquiry = useEnquirySubmission();
  const initialType =
    new URLSearchParams(location.search).get('type') === 'demo' ? 'Request a demo' : '';
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    try {
      const draft = sessionStorage.getItem('staymatrix-question');
      if (!draft) return;
      sessionStorage.removeItem('staymatrix-question');
      const [type, message] = JSON.parse(draft);
      if (!initialType && enquiryTypes.includes(type)) {
        formRef.current.elements.type.value = type;
        formRef.current.elements.message.value = message;
      }
    } catch {
      // Use the empty form when browser storage is unavailable.
    }
  }, [formRef, initialType]);

  function showErrors(form, issues) {
    setErrors(issues);
    // Follow the visual field order even when the server returns errors in a different order.
    const first = fields.find(field => issues[field.name]);
    if (first) form.elements.namedItem(first.name)?.focus();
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
      const result = await sendEnquiry(values);
      if (result.error) return setFeedback({ success: false, text: result.error });
      if (result.errors) return showErrors(form, result.errors);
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
      <h2 id="enquiry-heading">Send An Enquiry</h2>
      <p>All fields are required.</p>
      <input hidden name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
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
            <div key={name} className="reach-field">
              <label htmlFor={control.id}>{label}</label>
              {name !== 'message' && <ContactIcon name={name} />}
              {name === 'type' ? (
                <select {...control} defaultValue={initialType} disabled={sending}>
                  <option value="" disabled>
                    Select A Topic
                  </option>
                  {/* Display Title Case without changing the API topic values. */}
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.replace(/\b[a-z]/g, letter => letter.toUpperCase())}
                    </option>
                  ))}
                </select>
              ) : name === 'message' ? (
                <textarea
                  {...control}
                  rows={4}
                  readOnly={sending}
                  placeholder="How can we help your team?"
                />
              ) : (
                <input {...control} readOnly={sending} />
              )}
              {errors[name] && <small role="alert" id={name + '-error'}>{errors[name]}</small>}
            </div>
          );
        })}
      </div>
      <p className="reach-note">
        <ContactIcon name="lock" />
        Please leave out guest details and passwords.
      </p>
      <button disabled={sending}>
        {sending ? 'Sending…' : 'Send Enquiry'} <span aria-hidden="true">↗</span>
      </button>
      {feedback && (
        <p className="reach-feedback" role={feedback.success ? 'status' : 'alert'}>
          {feedback.text}
        </p>
      )}
    </form>
  );
}
