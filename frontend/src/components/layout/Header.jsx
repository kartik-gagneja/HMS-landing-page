import { useEffect, useRef, useState } from 'react';
import { modules } from '../../config/featureLinks';
import './Header.css';

import {
  ArrowRight, BedDouble, CalendarCheck, ChartColumn, ChevronDown, ConciergeBell,
  CreditCard, Package, ShieldCheck, UserRound, Utensils,
} from 'lucide-react';

// Icons ka order featureLinks ke modules jaisa rakho, warna galat icon dikhega.
const icons = [ConciergeBell, CalendarCheck, UserRound, CreditCard, Utensils,
  BedDouble, Package, ShieldCheck, ChartColumn];

function ModuleIcon({ index }) {
  const Icon = icons[index];
  return <Icon size={20} aria-hidden="true" />;
}

const sections = [
  ['solutions', 'Solutions'],
  ['faq', 'FAQ'],
  ['contact', 'Contact'],
];

export default function Header({ active, scrolled }) {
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
    // Escape dabane par menu band karke focus uske button par lautao.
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
              <ChevronDown aria-hidden="true" />
            </button>
            <div
              id="feature-panel"
              className={`mast-panel ${expanded ? 'expanded' : ''}`}
              inert={!expanded}
            >
              <div className="mast-heading">
                Hotel management
                <a href="/features" onClick={close}>
                  All features <ArrowRight aria-hidden="true" />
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
                      <ModuleIcon index={index} />
                    </span>
                    <strong>{title}</strong>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {sections.map(sectionLink)}
        </nav>
      </div>
    </header>
  );
}
