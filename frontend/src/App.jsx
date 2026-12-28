import ChatAssistant from './components/chat/ChatAssistant';
import { Suspense, useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { page, route } from './routes';

const Page = page.component;

// Chat button kisi heading ya control ko dhak raha ho to use temporarily chhupa do.
function useLauncherClearance() {
  useEffect(() => {
    const page = document.querySelector('main');
    if (!page) return;

    let observer;
    // Resize ke baad chat button ka naya area calculate karo.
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
      page.querySelectorAll('#enquiry, h2, button, a[href], select').forEach(el => observer.observe(el));
    }

    observeCorner();
    // FAQ filter badalne par purane buttons hat jaate hain, isliye naye buttons ko observe karo.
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

// Lazy page render hone ke baad hi uske sections aur hash link milte hain.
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
  const [enquiry, setEnquiry] = useState(null);
  const [scrolled, setScrolled] = useState(window.scrollY > 24);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  function selectTopic(type, message = '') {
    setEnquiry({ type, message, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(preference.matches);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Header active={route} scrolled={scrolled} />
      <Suspense
        fallback={
          <div className="route-loading" role="status">
            Loading {page.title}…
          </div>
        }
      >
        <PageEffects />
        <Page reduceMotion={reduceMotion} enquiry={enquiry} selectTopic={selectTopic} />
        <Footer />
      </Suspense>
      <ChatAssistant selectTopic={route === 'contact' ? selectTopic : undefined} />
    </>
  );
}
