import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import FeatureTour from './FeatureTour';
import { modules, previousLinks } from './featureModules';
import './FeaturesPage.css';

function readDestination() {
  const key = new URLSearchParams(location.search).get('module');
  const [id, screen] = Object.hasOwn(previousLinks, key) ? previousLinks[key] : [key];
  return { id, screen };
}

function ModuleIndex({ active, onSelect }) {
  return (
    <nav className="guide-index" aria-label="Feature modules">
      <div>
        {modules.map(({ id, label, title }) => (
          <a
            key={id}
            href={`/features?module=${id}`}
            aria-label={title}
            aria-current={active === id ? 'location' : undefined}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onSelect(id);
            }}
          >
            {label}
          </a>
        ))}
      </div>
      <select
        aria-label="Jump to a module"
        value={active}
        onChange={(event) => onSelect(event.target.value)}
      >
        <option value="" disabled>
          Explore All 9 Modules
        </option>
        {modules.map(({ id, title }) => (
          <option key={id} value={id}>
            {title}
          </option>
        ))}
      </select>
    </nav>
  );
}

export default function FeaturesPage() {
  const [destination, setDestination] = useState(readDestination);
  const [active, setActive] = useState('');

  useEffect(() => {
    const restore = () => setDestination(readDestination());
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  // Font load hone par text ki lines aur section ki position badal sakti hai.
  // Agar visitor ne doosra module chun liya hai to pehle wale par scroll mat karo.
  useEffect(() => {
    const target = document.getElementById(destination.id);
    if (!target) return;
    let cancelled = false;
    const scroll = () => {
      if (cancelled) return;
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
    };
    if (destination.clicked) scroll();
    else document.fonts.ready.then(scroll);
    return () => {
      cancelled = true;
    };
  }, [destination]);

  useEffect(() => {
    const chapters = modules.map(({ id }) => document.getElementById(id));
    function followScroll() {
      // Screen ke upar wale hisse mein jo chapter hai, uska link highlight karo.
      const marker = Math.min(280, window.innerHeight * 0.4);
      const match = chapters.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= marker && bounds.bottom > marker;
      });
      setActive(match?.id || '');
    }
    followScroll();
    window.addEventListener('scroll', followScroll, { passive: true });
    window.addEventListener('resize', followScroll);
    return () => {
      window.removeEventListener('scroll', followScroll);
      window.removeEventListener('resize', followScroll);
    };
  }, []);

  function selectModule(id) {
    const url = '/features?module=' + id;
    if (location.pathname + location.search !== url) history.pushState(null, '', url);
    setDestination({ id, clicked: true });
  }

  return (
    <main className="features-page">
      <section className="guide-hero">
        <img
          src="/films/terrace.webp"
          srcSet="/films/terrace-wide.webp 720w, /films/terrace.webp 1280w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
        />
        <div>
          <p className="guide-caption">StayMatrix features</p>
          <h1>
            From booking
            <br />
            <em>to checkout</em>
          </h1>
          <p>
            Explore the screens your team uses to assign rooms, welcome guests and settle the final bill
          </p>
          <button onClick={() => selectModule('front-office')}>
            Explore the modules <span aria-hidden="true"><ArrowDown size={18} aria-hidden="true" /></span>
          </button>
        </div>
      </section>
      <ModuleIndex active={active} onSelect={selectModule} />
      {modules.map((module, index) => (
        <FeatureTour
          key={module.id}
          module={module}
          number={index + 1}
          requestedScreen={destination.id === module.id ? destination.screen : undefined}
        />
      ))}
      <section className="guide-end">
        <div data-reveal>
          <h2>
            What would you like to see <em>in action?</em>
          </h2>
          <a href="/contact?type=demo#enquiry" className="button button-mint demo-link">
            Book a Demo <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
