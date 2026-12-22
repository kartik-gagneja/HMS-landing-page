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
          Explore all 9 modules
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

export default function FeaturesPage({ openDemo }) {
  const [destination, setDestination] = useState(readDestination);
  const [active, setActive] = useState('');

  useEffect(() => {
    const restore = () => setDestination(readDestination());
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  // Wait for Inter before positioning shared links. Line wrapping changes the height
  // of earlier chapters, especially on phones. Never scroll after a newer selection.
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
          src="/tour/lobby-1600.webp"
          srcSet="/tour/lobby-720.webp 720w, /tour/lobby-1600.webp 1600w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
        />
        <div>
          <p className="guide-caption">StayMatrix features</p>
          <h1>
            One stay.
            <br />
            <em>Every detail.</em>
          </h1>
          <p>
            Follow a booking from the first room search to the final invoice. Explore the screens your
            team uses along the way.
          </p>
          <button onClick={() => selectModule('front-office')}>
            Explore the modules <span aria-hidden="true">↓</span>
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
          <button className="button button-mint" onClick={openDemo}>
            Book a free demo <span>↗</span>
          </button>
        </div>
      </section>
    </main>
  );
}
