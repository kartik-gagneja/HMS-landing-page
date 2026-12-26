import { useRef } from 'react';
import StoryFilm from '../../components/media/StoryFilm';
import { email, phone, address, hours, socials } from '../../config/contactDetails';
import ContactIcon from './ContactIcon';
import EnquiryForm from './EnquiryForm';
import './ContactPage.css';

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

const shortcuts = [
  ['Request a demo', 'Tell us which tasks you would like to see.'],
  ['Pricing', 'Share your room count and number of properties.'],
  ['Technical support', 'Tell us which screen you were using and what happened.'],
];

export default function ContactPage({ reduceMotion }) {
  const form = useRef(null);
  function selectTopic(value) {
    const topic = form.current.elements.namedItem('type');
    topic.value = value;
    topic.dispatchEvent(new Event('change', { bubbles: true }));
    form.current.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
    form.current.elements.namedItem('hotelName').focus({ preventScroll: true });
  }

  return (
    <main className="reach-page">
      <section className="reach-hero story-film">
        <StoryFilm source="/films/reception" reduceMotion={reduceMotion} priority />
        <div>
          <p className="reach-caption">Contact StayMatrix</p>
          <h1>
            Let’s talk about
            <br />
            <em>your hotel.</em>
          </h1>
          <p>
            Ask about pricing, arrange a personal walkthrough or get help with StayMatrix.
          </p>
        </div>
      </section>
      <section className="reach-body">
        <div className="reach-intro">
          <p className="reach-caption">Get in touch</p>
          <h2>How can we <em>help?</em></h2>
          <ContactDetails />
          <div className="reach-topics">
            {shortcuts.map(([title, description]) => (
              <button key={title} onClick={() => selectTopic(title)} aria-controls="enquiry">
                <span className="reach-icon"><ContactIcon name={title} /></span>
                <strong>{title}</strong>
                <span className="reach-description">{description}</span>
                <span className="reach-arrow" aria-hidden="true">&rarr;</span>
              </button>
            ))}
          </div>
          <a href="/faq">
            Browse common questions <span aria-hidden="true">↗</span>
          </a>
        </div>
        <EnquiryForm formRef={form} />
      </section>
      <section className="reach-demo" data-reveal>
        <img
          src="/films/terrace.webp"
          srcSet="/films/terrace-wide.webp 720w, /films/terrace.webp 1280w"
          alt="A lakeside dining terrace framed by painted arches"
          loading="lazy"
        />
        <div>
          <p className="reach-caption">A guided walkthrough</p>
          <h2>
            See StayMatrix <em>in action.</em>
          </h2>
          <p>
            Choose a workflow, from a group arrival to the evening handover, and request a demo tailored
            to your property.
          </p>
          <button onClick={() => selectTopic('Request a demo')}>
            Request a Demo <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}
