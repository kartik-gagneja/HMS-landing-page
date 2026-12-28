import { ArrowDown, ArrowUpRight, ClockArrowUp, KeyRound, MoonStar, ChevronDown } from 'lucide-react';
import StoryFilm from '../../components/media/StoryFilm';
import { useEffect, useRef, useState } from 'react';
import './PlatformPage.css';

const moments = [
  {
    icon: ClockArrowUp,
    time: '10:30',
    title: 'A guest asks for a late checkout',
    text: 'Reception checks the next arrival and the cleaning schedule before offering an extra hour',
    photo: 'desert-reception',
    alt: 'A sandstone reception desk',
  },
  {
    icon: KeyRound,
    time: '14:00',
    title: 'A family arrives early',
    text: 'The desk checks linen changes and open repairs to find a room the family can use right away',
    photo: 'lake-suite',
    alt: 'A lakeside hotel suite',
  },
  {
    icon: MoonStar,
    time: '21:15',
    title: 'The night shift takes over',
    text: 'The night team checks who is still due to arrive and confirms that dinner charges reached the right room',
    photo: 'pink-lobby',
    alt: 'A pink hotel lobby with ornate arches',
  },
];

function HotelDay() {
  const [expanded, setExpanded] = useState(true);
  const [current, setCurrent] = useState(0);
  return (
    <section className="day-story story-wrap story-space" aria-labelledby="day-title">
      <div data-reveal>
        <p className="story-label">At the front desk</p>
        <h2 id="day-title">
          A day in <em>reception</em>
        </h2>
        <p className="story-body">
          Follow three decisions from the morning checkout rush to the evening handover
        </p>
        {moments.map(({ time, title, text, icon: Icon }, index) => (
          <div className="day-step" key={time}>
            <button
              aria-expanded={expanded && current === index}
              aria-controls={'moment-' + index}
              onClick={() => {
                setExpanded(current !== index || !expanded);
                setCurrent(index);
              }}
            >
              <span className="day-icon"><Icon size={21} /></span>
              <span><time>{time}</time>{title}</span>
              <ChevronDown className="day-chevron" size={19} />
            </button>
            <div className="day-detail" id={'moment-' + index} aria-hidden={!expanded || current !== index}>
              <div><p>{text}</p></div>
            </div>
          </div>
        ))}
      </div>
      <div className="day-photo" data-reveal>
        {moments.map(({ photo, alt }, index) => (
          <img
            key={photo}
            className={current === index ? 'selected' : ''}
            loading="lazy"
            src={`/interiors/${photo}.webp`}
            alt={alt}
            aria-hidden={current !== index}
          />
        ))}
      </div>
    </section>
  );
}

const properties = [
  [
    'Independent hotels',
    '/interiors/desert-lounge.webp',
    'A small team can handle bookings, check-ins and payments at the same desk, even when one person covers several roles',
  ],
  [
    'Boutique stays',
    '/interiors/pink-suite.webp',
    'Look up a returning guest’s past stays and use that context to make their next welcome more personal',
  ],
  [
    'Resorts',
    '/interiors/lake-dining.webp',
    'Coordinate rooms across the property and connect room-service orders to the right guest bill',
  ],
  [
    'Business hotels',
    '/interiors/lake-reception.webp',
    'Prepare for the morning departure rush by checking outstanding balances and reviewing invoices before guests reach reception',
  ],
  [
    'Hotel groups',
    '/interiors/pink-dining.webp',
    'Give teams a consistent way to record arrivals, follow up on repairs and review daily performance as new properties open',
  ],
];

// Gallery screen se bahar ho to animation rok do taaki browser ka kaam kam ho.
function PropertyGallery() {
  const windowRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
    observer.observe(windowRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="story-space properties" aria-labelledby="property-title">
      <div className="story-wrap property-heading" data-reveal>
        <h2 id="property-title">
          Built for every
          <br />
          <em>hospitality business</em>
        </h2>
      </div>
      <div className="property-window" ref={windowRef}>
        {/* Har copy ke baad barabar gap se loop dobara shuru hone par jhatka nahi dikhta. */}
        <div className="property-track">
          {[0, 1].map((copyIndex) => (
            <div className="property-set" key={copyIndex} aria-hidden={copyIndex === 1}>
              {properties.map(([title, photo, copy]) => (
                <article key={title}>
                  <div>
                    <img
                      loading="lazy"
                      decoding="async"
                      src={photo}
                      srcSet={photo.replace('.webp', '-480.webp') + ' 480w, ' + photo + ' 756w'}
                      sizes="(max-width: 850px) 80vw, 39vw"
                      alt=""
                    />
                  </div>
                  <h3>{title}</h3>
                  <p className="story-body">{copy}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PlatformPage({ reduceMotion }) {
  return (
    <main className="platform-page">
      <section className="story-hero story-film">
        <StoryFilm source="/films/courtyard" reduceMotion={reduceMotion} priority />
        <div className="story-wrap">
          <p className="story-label">The StayMatrix platform</p>
          <h1>
            <span>One hotel</span> <span>One connected team</span>
          </h1>
          <p>
            Give reception, housekeeping and accounts the same view of every booking, from arrival to checkout
          </p>
          <a href="/contact?type=demo#enquiry" className="button button-mint story-demo demo-link">
            Book a Demo <span aria-hidden="true"><ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
        <a className="story-down" href="#about-staymatrix">
          <span aria-hidden="true"><ArrowDown size={18} aria-hidden="true" /></span> Discover StayMatrix
        </a>
      </section>

      <section id="about-staymatrix" className="story-wrap story-space story-about">
        <div className="story-split" data-reveal>
          <div>
            <p className="story-label">About StayMatrix</p>
            <h2>
              Behind every stay,
              <br />
              <em>a whole team</em>
            </h2>
          </div>
          <div className="story-body">
            <p>
              StayMatrix is a hotel management platform for the people who welcome guests, prepare rooms,
              manage bookings and balance the books
            </p>
            <p>
              When a room changes, the next shift can see which room to prepare and what the guest has already paid
            </p>
          </div>
        </div>
        <div className="story-panorama">
          <img
            src="/films/reception.webp"
            srcSet="/films/reception-wide.webp 720w, /films/reception.webp 1280w"
            loading="lazy"
            alt="A carved sandstone hotel reception desk"
          />
        </div>
      </section>

      <HotelDay />

      <section className="story-tech story-space">
        <div className="story-wrap story-split" data-reveal>
          <div>
            <p className="story-label">Hospitality meets technology</p>
            <h2>
              One booking,
              <br />
              <em>one shared record</em>
            </h2>
          </div>
          <div className="story-body">
            <p>
              When a guest extends a stay, reception checks availability and updates the rate,
              housekeeping sees the new departure date and the desk can review all charges at checkout
            </p>
            <p>
              Those daily records also help managers see how rooms are selling, how much has been billed
              and which balances still need attention
            </p>
            <a className="story-link" href="/features">
              Explore the features <span><ArrowUpRight size={18} aria-hidden="true" /></span>
            </a>
          </div>
        </div>
        <div className="story-wrap story-film story-interior" data-reveal>
          <StoryFilm source="/films/terrace" reduceMotion={reduceMotion} />
        </div>
      </section>

      <section className="story-purpose story-space">
        <div className="story-wrap" data-reveal>
          <p className="story-label">Our vision &amp; mission</p>
          <h2>
            More time for <em>the welcome</em>
          </h2>
          <div className="purpose-columns">
            <div>
              <h3>Our vision</h3>
              <p>
                We want guests to feel recognized throughout their stay, even when a different person
                answers the phone, delivers dinner or handles checkout
              </p>
            </div>
            <div>
              <h3>Our mission</h3>
              <p>
                We design each workflow to mean fewer repeated entries, less
                time chasing room updates and a reliable record of what each guest has already paid
              </p>
            </div>
          </div>
        </div>
      </section>

      <PropertyGallery />

      <section className="story-finale">
        <img
          loading="lazy"
          src="/films/suite.webp"
          srcSet="/films/suite-wide.webp 720w, /films/suite.webp 1280w"
          alt=""
        />
        <div className="story-wrap" data-reveal>
          <p className="story-label">StayMatrix</p>
          <h2>
            Take us through a day
            <br />
            <em>at your property</em>
          </h2>
          <p>
            Bring a real challenge to your demo and we’ll walk through how your team could handle it in
            StayMatrix
          </p>
          <a href="/contact?type=demo#enquiry" className="button button-mint demo-link">
            Book a Demo <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
