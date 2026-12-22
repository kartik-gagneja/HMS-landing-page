import { useEffect, useRef, useState } from 'react';
import { modules } from '../../config/featureLinks';
import './Header.css';

const paths = [
  'M3 17h18M5 17a7 7 0 0 1 14 0M12 10V6m-2 0h4M2 20h20',
  'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5',
  'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
  'M2 5h20v14H2zM2 10h20M6 15h4',
  'M3 3v6q4 5 8 0V3M7 3v18M20 21V3q-5 3-5 10h5',
  'M3 19h18M4 19V7h5v5M4 12h16v7M16 4v5m-2-2h4',
  'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10',
  'M12 2l8 4v6q0 6-8 10-8-4-8-10V6z M8 12l3 3 5-6',
  'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
];

function Glyph({ path }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

const sections = [
  ['solutions', 'Solutions'],
  ['faq', 'FAQ'],
  ['contact', 'Contact'],
];

export default function Header({ active, scrolled, openDemo }) {
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const disclosure = useRef(null);
  const timer = useRef();

  function close() {
    clearTimeout(timer.current);
    setExpanded(false);
    setMobile(false);
  }

  useEffect(() => {
    const outside = (event) => {
      if (!root.current.contains(event.target)) close();
    };
    const escape = (event) => {
      if (event.key !== 'Escape') return;
      if (expanded) {
        setExpanded(false);
        disclosure.current.focus();
      } else if (mobile) {
        close();
        toggle.current.focus();
      }
    };
    const breakpoint = window.matchMedia('(max-width: 1080px)');
    breakpoint.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      clearTimeout(timer.current);
      breakpoint.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [mobile, expanded]);

  const sectionLink = ([id, label]) => (
    <a
      key={id}
      className="mast-link"
      href={`/${id}`}
      onClick={close}
      aria-current={active === id ? 'page' : undefined}
    >
      {label}
    </a>
  );

  return (
    <header
      ref={root}
      className={`mast ${scrolled ? 'compact' : ''} ${mobile || expanded ? 'showing' : ''}`}
    >
      <div className="mast-inner">
        <a className="brand" href="/" onClick={close} aria-label="StayMatrix platform">
          <svg className="mast-symbol" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <rect width="36" height="36" rx="11" fill="currentColor" />
            <path
              d="M8 25V12l10-5 10 5v13M13 25V15l5-2.5 5 2.5v10M18 19v6"
              fill="none"
              stroke="#10392b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          StayMatrix
        </a>
        <button
          ref={toggle}
          className="mast-toggle"
          aria-label="Toggle navigation"
          aria-controls="primary"
          aria-expanded={mobile}
          onClick={() => (mobile ? close() : setMobile(true))}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary" aria-label="Main" className={mobile ? 'mobile-visible' : ''}>
          <a
            className="mast-link"
            href="/platform"
            aria-current={active === 'platform' ? 'page' : undefined}
            onClick={close}
          >
            Platform
          </a>
          <div
            className="mast-features"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
            }}
            onPointerEnter={(e) => {
              clearTimeout(timer.current);
              if (!mobile && e.pointerType === 'mouse')
                timer.current = setTimeout(() => setExpanded(true), 110);
            }}
            onPointerLeave={(e) => {
              clearTimeout(timer.current);
              if (
                !mobile &&
                e.pointerType === 'mouse' &&
                !root.current.querySelector('.mast-panel :focus-visible')
              )
                timer.current = setTimeout(() => setExpanded(false), 200);
            }}
          >
            <a
              className="mast-link"
              href="/features"
              aria-current={active === 'features' ? 'page' : undefined}
              onClick={close}
            >
              Features
            </a>
            <button
              ref={disclosure}
              className="mast-chevron"
              aria-label="Features menu"
              aria-expanded={expanded}
              aria-controls="feature-panel"
              onClick={() => {
                clearTimeout(timer.current);
                setExpanded(!expanded);
              }}
            >
              <Glyph path="M6 9l6 6 6-6" />
            </button>
            <div
              id="feature-panel"
              className={`mast-panel ${expanded ? 'expanded' : ''}`}
              inert={!expanded}
            >
              <div className="mast-heading">
                Hotel management
                <a href="/features" onClick={close}>
                  All features <Glyph path="M4 12h16m-6-6 6 6-6 6" />
                </a>
              </div>
              <div className="mast-grid">
                {modules.map(({ id, title }, index) => (
                  <a
                    key={id}
                    href={'/features?module=' + id}
                    onClick={close}
                    style={{ '--delay': index * 26 + 'ms' }}
                  >
                    <span>
                      <Glyph path={paths[index]} />
                    </span>
                    <strong>{title}</strong>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {sections.map(sectionLink)}
        </nav>
        <div className="mast-actions">
          <button
            className="mast-demo"
            onClick={() => {
              close();
              openDemo();
            }}
          >
            Get Started <Glyph path="M5 19L19 5 M6 5h13v13" />
          </button>
        </div>
      </div>
    </header>
  );
}
