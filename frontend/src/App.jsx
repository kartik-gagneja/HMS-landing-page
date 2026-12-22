import Footer from './Footer';
import StoryFilm from './StoryFilm';
import { page, route } from './routes';
import Header from './Header';
import { Suspense, useEffect, useState } from 'react';
import FeatureModules from './FeatureModules';
import InteractiveSections from './InteractiveSections';

const modules = [
  { icon: '▦', label: 'Property management', title: 'Every room. Every rate. One calm view.', copy: 'Give your front desk a single source of truth for reservations, guests, folios, and housekeeping.', accent: 'mint' },
  { icon: '↗', label: 'Revenue intelligence', title: 'Turn demand into better decisions.', copy: 'See occupancy, ADR, and RevPAR at a glance. Move faster when the market moves.', accent: 'violet' },
  { icon: '⌁', label: 'Guest experience', title: 'Make every stay feel effortless.', copy: 'Automate the small moments so your team can focus on the ones guests remember.', accent: 'peach' },
];

// Simple data keeps benefit cards easy to edit.
const benefits = [
  ['/1564501049412-61c2a3083791.webp', 'Centralized Hotel Management', 'Run your entire property from one clear workspace.'],
  ['/1566073771259-6a8506099945.webp', 'Simplified Reservations', 'Keep every booking, guest, and rate in sync.'],
  ['/1578683010236-d716f9a3f461.webp', 'Better Room Visibility', 'See availability and housekeeping status at a glance.'],
  ['/1551882547-ff40c63fe5fa.webp', 'Organized Hotel Operations', 'Give every team a calmer, more focused workflow.'],
];

const faqs = [
  ['What is this Hotel Management System?', 'HMS is a frontend preview of a hotel management platform, designed to present hotel workflows in one clear place.'],
  ['Which hotel operations can I manage?', 'The HMS areas shown here include front desk, reservations, check-in and check-out, reservation calendar, room rack, finance, hotel operations and administration.'],
  ['Can I see the HMS before purchasing?', 'Yes. Use the demo request form to ask for a walkthrough of the HMS.'],
  ['How can I request a demo?', 'Select any Book a Demo or Request a Demo button and complete the two-step enquiry form.'],
  ['How do I get access to the HMS?', 'After you request a demo, the team can discuss the next steps for access with you.'],
  ['Is the HMS suitable for my property?', 'The best way to find out is to request a demo and discuss your property’s needs with the team.'],
];

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span>; }

// Mount after the route chunk resolves so hash targets and reveal nodes exist.
function PageEffects() {
  // Reveal sections as they enter the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('.homepage > section:not(#home), [data-reveal], .hms-feature-card, .module-row, .why-card, .step-card').forEach((item) => {
      item.classList.add('motion-ready');
      observer.observe(item);
    });
    // Native lazy loading can fetch the entire second section on first paint.
    const photos = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const url = target.dataset.photo;
        target.sizes = '(max-width: 640px) 92vw, (max-width: 1050px) 45vw, 23vw';
        target.srcset = url.replace('.webp', '-800.webp') + ' 800w, ' + url + ' 1600w';
        target.src = url;
        photos.unobserve(target);
      }
    }, { rootMargin: '280px' });
    document.querySelectorAll('[data-photo]').forEach(photo => photos.observe(photo));
    return () => {
      observer.disconnect();
      photos.disconnect();
    };
  }, []);

  // Preserve shared homepage anchors alongside the dedicated pages.
  useEffect(() => {
    if (page) document.title = `${page.title} | StayMatrix`;
    if (!page && location.hash === '#hms-features') location.replace('/features');
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return null;
}

const Page = page?.component;

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeModule, setActiveModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoStep, setDemoStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', property: '', rooms: '1–25 rooms', phone: '' });
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setReduceMotion(preference.matches);
    };
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reveal sections as they enter the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('.homepage > section, [data-reveal], .hms-feature-card, .module-row, .why-card, .step-card').forEach((item) => {
      item.classList.add('motion-ready');
      observer.observe(item);
    });
    // Native lazy loading can fetch the entire second section on first paint.
    const photos = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const url = target.dataset.photo;
        target.sizes = '(max-width: 640px) 92vw, (max-width: 1050px) 45vw, 23vw';
        target.srcset = url.replace('.webp', '-800.webp') + ' 800w, ' + url + ' 1600w';
        target.src = url;
        photos.unobserve(target);
      }
    }, { rootMargin: '280px' });
    document.querySelectorAll('[data-photo]').forEach(photo => photos.observe(photo));
    return () => {
      observer.disconnect();
      photos.disconnect();
    };
  }, []);

  // Preserve shared homepage anchors alongside the dedicated pages.
  useEffect(() => {
    if (page) document.title = `${page.title} | StayMatrix`;
    if (!page && location.hash === '#hms-features') location.replace('/features');
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  function goTo(id) {
    if (id === 'faq') return location.assign('/faq');
    if (id === 'features') return location.assign('/features');
    const target = id === 'modules' ? 'hms-modules' : id;
    if (page) return location.assign(target === 'home' ? '/' : '/#' + target);
    document.getElementById(target)?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth' });
  }
  const openDemo = () => { setDemoOpen(true); setDemoStep(1); setSubmitted(false); };
  const closeDemo = () => setDemoOpen(false);
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  return <>
    <Header active={route} scrolled={scrolled} openDemo={openDemo} />

    <Suspense fallback={<div className="route-loading" role="status">Loading {page?.title}...</div>}>
    <PageEffects />
    {Page ? <Page openDemo={openDemo} reduceMotion={reduceMotion} /> : <main className="homepage">
      <section id="home" className="hero section-dark">
        <StoryFilm className="hotel-film" source="/hotel" priority reduceMotion={reduceMotion} />
        <div className="hotel-shade absolute inset-0 -z-10" aria-hidden="true" />
        <div className="hero-copy">
          <div className="hotel-kicker">Hotel management software</div>
          <h1>Run your hotel.<br />Know every stay.</h1>
          <p className="hero-sub">Bring bookings, room availability and revenue together so your team can focus on guests.</p>
          <div className="hero-actions"><button data-route="/contact" className="button button-mint hero-book" onClick={() => location.assign('/contact?type=demo#enquiry')}>Book a Demo <span>↗</span></button><button data-route="/features" className="text-button" onClick={() => goTo('features')}>Explore Features <span>↓</span></button></div>
        </div>
        <div className="hotel-metrics" role="group" aria-label="Sample hotel analytics">
          {[
            ['Bookings', '128', 'M1 30L12 22L22 25L36 12L46 17L61 5'],
            ['Occupancy', '82.4%', 'M1 30L12 28L23 18L34 21L43 10L52 12L61 4'],
            ['Revenue', '?2,84,920', 'M1 30L12 21L21 24L32 14L41 18L51 7L61 3']
          ].map(([label, value, trend]) => (
            <div className="hotel-stat" key={label}>
              <span>{label}</span><strong>{value}</strong>
              <svg viewBox="0 0 64 34" aria-hidden="true">
                <path d={trend} stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits: four quick reasons to choose HMS. */}
      <section id="platform" className="benefits section-light">
        <div className="benefits-heading"><span className="section-kicker">MADE FOR THE WAY HOTELS WORK</span><h2>Less admin.<br /><em>More hospitality.</em></h2></div>
        <div className="benefit-grid">
          {benefits.map(([photo, title, copy]) => (
            <article className="benefit-card" key={title}>
              <img data-photo={photo} alt="" loading="lazy" decoding="async" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="proof section-light"><div className="proof-intro"><span className="section-kicker">BUILT FOR THE BUSINESS OF STAYING</span><h2>One platform.<br /><em>Every detail.</em></h2></div><div className="proof-grid"><div><strong>40<span>k+</span></strong><small>Rooms running on HMS</small></div><div><strong>99.9<span>%</span></strong><small>Platform uptime</small></div><div><strong>24<span>/7</span></strong><small>Support when you need it</small></div></div></section>

      <section id="features" className="feature-intro section-light"><div className="section-heading"><span className="section-kicker">LESS ADMIN. MORE HOSPITALITY.</span><h2>Everything your hotel runs on,<br /><em>in one beautiful place.</em></h2><p>From the first booking to the final folio, HMS connects your operation so your team can move with clarity.</p></div><div className="feature-cards"><div className="feature-card card-dark"><span className="card-number">01</span><Icon>⌁</Icon><h3>Make the busy<br />days feel lighter.</h3><p>Automate repetitive work and give your team back the moments that matter.</p><button onClick={() => goTo('modules')}>Explore features <span>↗</span></button></div><div className="feature-card card-mint"><span className="card-number">02</span><div className="mini-bars"><i /><i /><i /><i /></div><h3>See the whole<br />picture at a glance.</h3><p>Live insights that help you make confident decisions, faster.</p></div><div className="feature-card card-outline"><span className="card-number">03</span><div className="orbit-art"><span>H</span><i /><i /><i /></div><h3>Your tools.<br />Finally in sync.</h3><p>Connect the systems you already love. Keep one source of truth.</p></div></div></section>

      <section id="modules" className="modules section-dark"><div className="module-copy"><span className="section-kicker light">THE HMS PLATFORM</span><h2>One login.<br /><em>The whole hotel.</em></h2><p>Purpose-built modules that work better together. Select a module to see how HMS helps your team do their best work.</p><div className="module-tabs">{modules.map((m, i) => <button className={activeModule === i ? 'active' : ''} key={m.label} onClick={() => setActiveModule(i)}><span>{m.icon}</span>{m.label}<b>↗</b></button>)}</div></div><div className={`module-showcase ${modules[activeModule].accent}`}><div className="showcase-header"><span>{modules[activeModule].icon}</span><span>HMS / {modules[activeModule].label.toUpperCase()}</span><span className="live-dot">● LIVE</span></div><div className="showcase-content"><div className="showcase-metric"><small>Today's occupancy</small><strong>82.4%</strong><span>↑ 12.8% <b>vs last week</b></span></div><div className="donut"><div><strong>82%</strong><small>occupied</small></div></div><div className="showcase-list"><div><span className="list-dot mint-dot" /> Check-ins <b>14</b></div><div><span className="list-dot purple-dot" /> Check-outs <b>09</b></div><div><span className="list-dot peach-dot" /> In-house guests <b>87</b></div></div></div><div className="showcase-footer"><span>Updated just now</span><button onClick={openDemo}>See it in a demo <span>↗</span></button></div></div></section>

      <section id="about" className="story section-light"><div className="story-visual"><div className="story-circle"><div className="story-card"><span>HMS</span><strong>Work<br /><em>beautifully.</em></strong><small>DESIGNED FOR THE<br />WAY HOTELS REALLY RUN</small></div></div><span className="story-label label-top">LESS FRICTION</span><span className="story-label label-bottom">MORE FLOW</span></div><div className="story-copy"><span className="section-kicker">A BETTER WAY TO RUN</span><h2>Hospitality is<br /><em>human work.</em></h2><p>We believe the best hotel technology should feel invisible. It should remove friction, surface what matters, and let your people spend more time creating stays worth remembering.</p><p>HMS gives every role—from the front desk to the owner—a clearer way forward.</p><button className="line-button" onClick={openDemo}>Discover our approach <span>↗</span></button></div></section>

      <section className="testimonial section-sage"><div className="quote-mark">“</div><blockquote>HMS has changed the rhythm of our hotel. The team spends less time chasing information and more time looking after our guests.</blockquote><div className="quote-author"><div className="author-avatar">RS</div><div><strong>Rhea Shah</strong><span>General Manager · The Fern House, Goa</span></div></div><div className="quote-metrics"><div><strong>+22%</strong><span>Direct bookings</span></div><div><strong>−14 hrs</strong><span>Admin time / week</span></div><div><strong>4.9<span>/5</span></strong><span>Team adoption</span></div></div></section>

      <section id="faq" className="faq section-light"><div className="faq-heading"><span className="section-kicker">SECTION 9 / FAQ</span><h2>Answers for<br /><em>your hotel.</em></h2><p>Still curious? We would love to show you around.</p><button className="line-button" onClick={openDemo}>Contact Sales <span>↗</span></button></div><div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${openFaq === i ? 'open' : ''}`} key={q}><button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span>{q}</span><b>{openFaq === i ? '−' : '+'}</b></button><div className="faq-answer"><p>{a}</p></div></div>)}</div></section>

      <section id="contact" className="cta section-dark"><div className="cta-glow" /><span className="section-kicker light">SECTION 10 / YOUR NEXT STEP</span><h2>Ready to Simplify<br /><em>Your Hotel Operations?</em></h2><p>Discover how our Hotel Management System can help streamline your hotel's daily operations.</p><button className="button button-mint" onClick={openDemo}>Book a Free Demo <span>↗</span></button></section>
      <FeatureModules />
      <InteractiveSections />
    </main>}

    <Footer />
    </Suspense>

    {demoOpen && <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="demo-modal"><button className="close-modal" onClick={closeDemo}>×</button>{submitted ? <div className="success-state"><div className="success-icon">✓</div><span className="section-kicker">YOU'RE ALL SET</span><h2>We'll be in touch,<br /><em>{form.name || 'soon'}.</em></h2><p>Thanks for your interest in HMS. Our team will reach out to schedule your personalised demo.</p><button className="button button-dark" onClick={closeDemo}>Back to HMS <span>↗</span></button></div> : <><div className="modal-aside"><span className="brand-mark">H</span><span className="modal-step">STEP {demoStep} OF 2</span><div><h3>See what calm<br /><em>looks like.</em></h3><p>Tell us a little about your hotel and we'll tailor the demo to you.</p></div><span className="modal-aside-foot">HMS / DEMO REQUEST</span></div><div className="modal-form"><div className="form-progress"><i className={demoStep >= 1 ? 'done' : ''} /><i className={demoStep >= 2 ? 'done' : ''} /></div><span className="section-kicker">{demoStep === 1 ? 'A LITTLE ABOUT YOU' : 'A LITTLE ABOUT YOUR HOTEL'}</span><h2>{demoStep === 1 ? 'Let’s get to know<br />each other.' : 'Tell us about<br />your property.'}</h2>{demoStep === 1 ? <div className="form-fields"><label>Your name<input value={form.name} onChange={update('name')} placeholder="e.g. Arjun Mehta" /></label><label>Work email<input value={form.email} onChange={update('email')} type="email" placeholder="you@yourhotel.com" /></label><label>Phone number <span className="optional">optional</span><input value={form.phone} onChange={update('phone')} placeholder="+91 00000 00000" /></label></div> : <div className="form-fields"><label>Property name<input value={form.property} onChange={update('property')} placeholder="e.g. The Fern House" /></label><label>How many rooms?<select value={form.rooms} onChange={update('rooms')}><option>1–25 rooms</option><option>26–75 rooms</option><option>76–150 rooms</option><option>150+ rooms</option></select></label></div>}<div className="form-actions">{demoStep === 2 && <button className="back-button" onClick={() => setDemoStep(1)}>← Back</button>}<button className="button button-dark" onClick={() => demoStep === 1 ? setDemoStep(2) : setSubmitted(true)}>{demoStep === 1 ? 'Next step' : 'Request my demo'} <span>↗</span></button></div><small className="privacy-note">By continuing, you agree to our privacy policy.</small></div></>}</div></div>}
  </>;
}

export default App;
