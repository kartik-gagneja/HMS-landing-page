import { X, Maximize2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './FeatureTour.css';

function Screenshot({ screen }) {
  // Har preview ka apna dialog hai, isliye doosre module ki image nahi khulegi.
  const dialog = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const alt = screen.title + ' in StayMatrix';

  return (
    <>
      <button
        className="guide-shot"
        aria-label={'Enlarge ' + alt}
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
      >
        <img key={screen.image} src={screen.image} alt={alt} loading="lazy" decoding="async" />
        <span>
          Full screen{' '}
          <Maximize2 size={18} aria-hidden="true" />
        </span>
      </button>
      <dialog ref={dialog} className="guide-dialog" aria-label={alt} onClose={() => setZoomed(false)}>
        <div>
          <strong>{screen.title}</strong>
          <button onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Fit' : 'Zoom in'}</button>
          <button aria-label="Close preview" onClick={() => dialog.current.close()}>
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <div className={zoomed ? 'guide-zoom expanded' : 'guide-zoom'} tabIndex={0}>
          <img src={screen.image} alt={alt} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

export default function FeatureTour({ module, number, requestedScreen }) {
  const { id, title, photo, alt, intro, screens } = module;
  const [selected, setSelected] = useState(0);
  const screen = screens[selected];

  useEffect(() => {
    if (requestedScreen)
      setSelected(
        Math.max(
          0,
          screens.findIndex((item) => item.id === requestedScreen),
        ),
      );
  }, [requestedScreen, screens]);

  // Do modules mein ek hi screen ho sakti hai. Arrow keys se focus isi module ke tabs mein rakho.
  function navigateTabs(event) {
    const count = screens.length;
    const next = {
      ArrowLeft: (selected + count - 1) % count,
      ArrowRight: (selected + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    event.currentTarget.children[next].focus();
  }

  return (
    <section className={`chapter chapter-${id}`} id={id} aria-labelledby={id + '-title'}>
      <div className="chapter-layout" data-reveal>
        <div className="chapter-intro">
          <p className="guide-caption">0{number} / 09</p>
          <h2 id={id + '-title'}>{title}</h2>
          <p>{intro}</p>
        </div>
        <div className="chapter-photo">
          <img
            src={`/interiors/${photo}.webp`}
            srcSet={`/interiors/${photo}-480.webp 480w, /interiors/${photo}.webp 756w`}
            sizes={number === 2 || number === 9 ? '100vw' : '(max-width: 850px) 100vw, 48vw'}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="guide-tabs" role="tablist" aria-label={title} onKeyDown={navigateTabs}>
          {screens.map((item, index) => (
            <button
              key={item.id}
              id={id + '-tab-' + index}
              role="tab"
              aria-controls={id + '-panel'}
              aria-selected={selected === index}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div
          className="guide-panel"
          id={id + '-panel'}
          role="tabpanel"
          aria-labelledby={id + '-tab-' + selected}
        >
          <div className="guide-notes" key={screen.id}>
            <h3>{screen.title}</h3>
            <p>{screen.summary}</p>
            <ul>
              {screen.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
          <Screenshot screen={screen} />
        </div>
      </div>
    </section>
  );
}
