import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { enquiryTypes, validateEnquiry } from './enquiryValidation';
import ContactIcon from './ContactIcon';

const fields = [
  { name: 'hotelName', label: 'Hotel Or Property Name', autoComplete: 'organization', maxLength: 120, placeholder: 'Your hotel name' },
  { name: 'type', label: 'Enquiry Type' },
  { name: 'email', label: 'Business Email', type: 'email', autoComplete: 'email', maxLength: 254, placeholder: 'you@hotel.com' },
  { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel', maxLength: 30, placeholder: '+91 98765 43210' },
  { name: 'message', label: 'Your Message', maxLength: 3000 },
];

export default function EnquiryForm({ enquiry }) {
  const formRef = useRef(null);
  const initialType =
    new URLSearchParams(location.search).get('type') === 'demo' ? 'Request a demo' : '';
  const [topic, setTopic] = useState(initialType);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      // Seedhe demo link se aaye hain to purane draft ka topic use mat karo.
<<<<<<< HEAD
      const draft = localStorage.getItem('staymatrix-question');
      if (!draft) return;
      localStorage.removeItem('staymatrix-question');
=======
      const draft = sessionStorage.getItem('staymatrix-question');
      if (!draft) return;
      sessionStorage.removeItem('staymatrix-question');
>>>>>>> origin/main
      const [type, message] = JSON.parse(draft);
      if (!initialType && enquiryTypes.includes(type)) {
        setTopic(type);
        formRef.current.elements.message.value = message;
      }
    } catch {
      // Browser storage band ho to visitor form khud bhar sakta hai.
    }
  }, [initialType]);

  useEffect(() => {
    if (!enquiry) return;
    const form = formRef.current;
    setTopic(enquiry.type);
    // Visitor ne pehle se message likha hai to chat ka sawaal uski jagah mat daalo.
    form.elements.message.value ||= enquiry.message;
    form.scrollIntoView({ behavior: enquiry.behavior });
    form.elements.hotelName.focus({ preventScroll: true });
  }, [enquiry]);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const issues = validateEnquiry(Object.fromEntries(new FormData(form)));
    setErrors(issues);
    // Tab order ke hisaab se pehli galat field par focus bhejo.
    const first = fields.find(field => issues[field.name]);
    if (first) form.elements.namedItem(first.name)?.focus();
  }

  function clearFeedback(event) {
    const name = event.target.name;
    if (errors[name]) setErrors((current) => ({ ...current, [name]: null }));
  }

  return (
    <form
      ref={formRef}
      id="enquiry"
      className="reach-form"
      noValidate
      onSubmit={submit}
      onChange={clearFeedback}
      aria-labelledby="enquiry-heading"
    >
      <h2 id="enquiry-heading">Send An Enquiry</h2>
      <p>All fields are required</p>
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
                <select {...control} value={topic} onChange={event => setTopic(event.target.value)}>
                  <option value="" disabled>
                    Select A Topic
                  </option>
                  {/* Sirf label ke shabdon ko capital karo, option ki asli value wahi rahegi. */}
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type.replace(/\b[a-z]/g, letter => letter.toUpperCase())}
                    </option>
                  ))}
                </select>
              ) : name === 'message' ? (
                <textarea {...control} rows={4} placeholder="How can we help your team?" />
              ) : (
                <input {...control} />
              )}
              {errors[name] && <small role="alert" id={name + '-error'}>{errors[name]}</small>}
            </div>
          );
        })}
      </div>
      <p className="reach-note">
        <ContactIcon name="lock" />
        Please leave out guest details and passwords
      </p>
      <button disabled>
        Send Enquiry <span aria-hidden="true"><ArrowUpRight size={18} aria-hidden="true" /></span>
      </button>
      <p className="reach-feedback">Online enquiries are currently unavailable.</p>
    </form>
  );
}
