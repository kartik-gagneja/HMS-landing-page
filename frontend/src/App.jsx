import Assistant from './components/Assistant';
import { Suspense, useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import DemoModal from './components/demo/DemoModal';
import { page, route } from './routes';

const Page = page.component;

// Only hide the closed launcher when it would overlap a form or an FAQ toggle.
function useLauncherClearance() {
  useEffect(() => {
    const page = document.querySelector('main');
    const controls = page?.querySelectorAll('#enquiry, .help-question button');
    if (!controls?.length) return;

    let observer;
    function observeCorner() {
      observer?.disconnect();
      const overlapping = new Set();
      const top = Math.max(0, window.innerHeight - 80);
      const left = Math.max(0, window.innerWidth - 128);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlapping.add(entry.target);
          else overlapping.delete(entry.target);
        }
        page.classList.toggle('near-chat', overlapping.size > 0);
      }, { rootMargin: '-' + top + 'px 0px 0px -' + left + 'px' });
      page.querySelectorAll('#enquiry, .help-question button').forEach(el => observer.observe(el));
    }

    observeCorner();
    // FAQ filters replace the current set of questions without changing routes.
    const updates = new MutationObserver(observeCorner);
    const library = page.querySelector('.help-library');
    if (library) updates.observe(library, { childList: true, subtree: true });
    window.addEventListener('resize', observeCorner);
    return () => {
      updates.disconnect();
      observer.disconnect();
      window.removeEventListener('resize', observeCorner);
      page.classList.remove('near-chat');
    };
  }, []);
}

function PageEffects() {
  useLauncherClearance();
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
      {!demoOpen && <Assistant openDemo={openDemo} />}
      {demoOpen && <DemoModal closeDemo={() => setDemoOpen(false)} form={form} update={update} />}
    </>
  );
}
