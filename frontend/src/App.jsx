import { Suspense, useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import DemoModal from './components/demo/DemoModal';
import { page, route } from './routes';

const Page = page.component;

// Wait for the lazy page to mount before resolving anchors and observing sections.
function PageEffects() {
  useEffect(() => {
    document.title = page.title + ' | StayMatrix';
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll('[data-reveal]').forEach((section) => {
      section.classList.add('motion-ready');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}

export default function App() {
  const [scrolled, setScrolled] = useState(window.scrollY > 24);
  const [demoOpen, setDemoOpen] = useState(false);
  // Retain draft values when the preview closes, but reset its step on reopen.
  const [form, setForm] = useState({
    name: '',
    email: '',
    property: '',
    rooms: '1–25 rooms',
    phone: '',
  });
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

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

  const openDemo = () => setDemoOpen(true);
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  return (
    <>
      <Header active={route} scrolled={scrolled} openDemo={openDemo} />
      <Suspense
        fallback={
          <div className="route-loading" role="status">
            Loading {page.title}...
          </div>
        }
      >
        <PageEffects />
        <Page openDemo={openDemo} reduceMotion={reduceMotion} />
        <Footer />
      </Suspense>
      {demoOpen && <DemoModal closeDemo={() => setDemoOpen(false)} form={form} update={update} />}
    </>
  );
}
