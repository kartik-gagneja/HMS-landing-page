import { useState } from 'react';
import StoryFilm from '../../components/media/StoryFilm';
import { solutions } from './solutions';
import './SolutionsPage.css';

function Workflow({ item }) {
  const [step, setStep] = useState(0);
  return (
    <div className="sm-work">
      <h3>How it works</h3>
      <div className="sm-track" style={{ '--progress': (step + 1) / item.steps.length }}>
        {item.steps.map(([title], index) => (
          <button key={title} aria-pressed={step === index} onClick={() => setStep(index)}>
            <span>0{index + 1}</span>
            {title}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p key={step}>{item.steps[step][1]}</p>
      </div>
      <a href={'/features?module=' + item.module}>Explore the features ↗</a>
    </div>
  );
}

function Explorer() {
  const [selected, select] = useState(0);
  const item = solutions[selected];
  const photo = '/tour/' + item.photo;
  // Keep keyboard focus on the active tab while the comparison changes.
  function navigate(event) {
    const tabs = event.currentTarget.children;
    const next = {
      ArrowRight: (selected + 1) % tabs.length,
      ArrowLeft: (selected + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    select(next);
    tabs[next].focus();
  }

  return (
    <section className="sm-explore" id="solutions-explorer">
      <h2 data-reveal>Where does your team need help?</h2>
      <div className="sm-tabs" role="tablist" aria-label="Hotel solutions" onKeyDown={navigate}>
        {solutions.map(({ id, title }, index) => (
          <button
            key={id}
            id={id}
            role="tab"
            aria-selected={selected === index}
            aria-controls="solution-panel"
            tabIndex={selected === index ? 0 : -1}
            onClick={() => select(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="solution-panel" aria-labelledby={item.id} tabIndex={0}>
        <div className="sm-compare" data-reveal>
          <div className="sm-scene">
            <img
              key={photo}
              src={photo + '-1600.webp'}
              loading="lazy"
              srcSet={photo + '-720.webp 720w, ' + photo + '-1600.webp 1600w'}
              sizes="(max-width: 850px) 100vw, 42vw"
              alt={item.alt}
            />
            <h3 key={item.id}>{item.scenario}</h3>
          </div>
          <dl key={item.id}>
            <div>
              <dt>The challenge</dt>
              <dd>{item.challenge}</dd>
            </div>
            <div>
              <dt>With StayMatrix</dt>
              <dd>{item.response}</dd>
            </div>
            <div>
              <dt>For your hotel</dt>
              <dd>{item.benefit}</dd>
            </div>
          </dl>
        </div>
        {/* Switching departments always starts the new walkthrough at step one. */}
        <div data-reveal>
          <Workflow key={item.id} item={item} />
        </div>
      </div>
    </section>
  );
}

export default function SolutionsPage({ openDemo, reduceMotion }) {
  return (
    <main className="solutions-page">
      <section className="story-film sm-intro">
        <StoryFilm source="/hotel" priority reduceMotion={reduceMotion} />
        <div className="sm-label">StayMatrix solutions</div>
        <h1>
          The room is booked.
          <br />
          <em>Is it ready?</em>
        </h1>
        <p>
          From an early arrival to the final bill, see how eight everyday hotel challenges play out
          across your teams.
        </p>
        <a href="#solutions-explorer">Explore solutions ↓</a>
      </section>
      <Explorer />
      <section className="story-film sm-end">
        <StoryFilm source="/stays/dusk" reduceMotion={reduceMotion} />
        <div data-reveal>
          <h2>
            Bring your team’s
            <br />
            <em>toughest shift.</em>
          </h2>
          <p>Tell us where delays happen. We’ll walk through that scenario with you in StayMatrix.</p>
          <a href="/contact?type=demo#enquiry">Request a Demo</a>
          <button onClick={openDemo}>Get Started ↗</button>
        </div>
      </section>
    </main>
  );
}
