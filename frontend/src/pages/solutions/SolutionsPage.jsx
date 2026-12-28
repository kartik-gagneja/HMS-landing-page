import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import StoryFilm from '../../components/media/StoryFilm';
import { solutions } from './solutionWorkflows';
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
      <a href={'/features?module=' + item.module}>Explore the features <ArrowUpRight size={18} aria-hidden="true" /></a>
    </div>
  );
}

function Explorer() {
  const [selected, select] = useState(0);
  const item = solutions[selected];
  const photo = '/interiors/' + item.photo;
  // Keyboard se tab badalte waqt focus bhi naye tab par le jao.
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
      <h2 data-reveal>Choose a task to explore</h2>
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
              src={photo + '.webp'}
              loading="lazy"
              srcSet={photo + '-480.webp 480w, ' + photo + '.webp 756w'}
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
        {/* Department badalte hi naya walkthrough pehle step se shuru hota hai. */}
        <div data-reveal>
          <Workflow key={item.id} item={item} />
        </div>
      </div>
    </section>
  );
}

export default function SolutionsPage({ reduceMotion }) {
  return (
    <main className="solutions-page">
      <section className="story-film sm-intro">
        <StoryFilm source="/films/suite" priority reduceMotion={reduceMotion} />
        <div className="sm-label">StayMatrix solutions</div>
        <h1>
          An early arrival
          <br />
          <em>Is the room ready?</em>
        </h1>
        <p>
          See how your teams handle eight everyday situations, from an early check-in to the evening handover
        </p>
        <a href="#solutions-explorer">Explore solutions <ArrowDown size={18} aria-hidden="true" /></a>
      </section>
      <Explorer />
      <section className="story-film sm-end">
        <StoryFilm source="/films/courtyard" reduceMotion={reduceMotion} />
        <div data-reveal>
          <h2>
            Bring your team’s
            <br />
            <em>toughest shift</em>
          </h2>
          <p>Tell us where delays happen and we’ll walk through that scenario with you in StayMatrix</p>
          <a className="demo-link" href="/contact?type=demo#enquiry">Book a Demo <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </section>
    </main>
  );
}
