import { useRef, useState } from 'react';
import { topics } from './faqContent';
import './FaqPage.css';

// Match common variants such as “check-in”, “check in” and “checkin”.
const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/\bcheck[\s-]+(in|out)\b/g, 'check$1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const entries = topics.flatMap(({ title, questions }, topic) =>
  questions.map(([question, answer]) => ({
    topic,
    question,
    answer,
    keywords: normalize([title, question, answer].join(' ')),
  })),
);

function TopicTabs({ labels, selected, onSelect }) {
  function handleKeys(event) {
    const count = labels.length;
    const previous = (selected + count - 1) % count;
    const next = (selected + 1) % count;
    const index = {
      ArrowUp: previous,
      ArrowLeft: previous,
      ArrowDown: next,
      ArrowRight: next,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    onSelect(index);
    event.currentTarget.children[index].focus();
  }

  return (
    <div role="tablist" aria-label="FAQ categories" className="help-tabs" onKeyDown={handleKeys}>
      {labels.map((title, index) => (
        <button
          key={title}
          role="tab"
          id={`topic-${index}`}
          aria-selected={selected === index}
          aria-controls="help-results"
          tabIndex={selected === index ? 0 : -1}
          onClick={() => onSelect(index)}
        >
          {title}
          <span aria-hidden="true">↗</span>
        </button>
      ))}
    </div>
  );
}

function Question({ item, index, expanded, onToggle }) {
  return (
    <article className="help-question" style={{ '--delay': Math.min(index, 5) * 45 + 'ms' }}>
      <h3>
        <button aria-expanded={expanded} aria-controls={`answer-${index}`} onClick={onToggle}>
          {item.question}
          <span className="help-plus" aria-hidden="true" />
        </button>
      </h3>
      <div className="help-answer" id={`answer-${index}`} aria-hidden={!expanded}>
        <div>
          <p>{item.answer}</p>
        </div>
      </div>
    </article>
  );
}

export default function FaqPage({ openDemo }) {
  const search = useRef(null);
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(null);
  const terms = normalize(query).split(' ').filter(Boolean);
  const allTopics = topics.length;
  const labels = topics.map((item) => item.title);
  if (query.trim()) labels.push('All topics');

  const results = entries.filter(
    (item) =>
      (topic === allTopics || item.topic === topic) &&
      terms.every((term) => item.keywords.includes(term)),
  );

  function selectTopic(index) {
    setTopic(index);
    setOpenQuestion(null);
  }

  // A new search covers every category, even if the visitor was browsing a single topic.
  function updateSearch(value) {
    setQuery(value);
    selectTopic(value.trim() ? allTopics : 0);
  }

  function clearSearch() {
    updateSearch('');
    search.current.focus();
  }

  return (
    <main className="help-page">
      <section className="help-hero" aria-labelledby="help-title">
        <img
          src="/films/reception.webp"
          srcSet="/films/reception-wide.webp 720w, /films/reception.webp 1280w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
        />
        <div>
          <p className="help-label">StayMatrix · Frequently asked questions</p>
          <h1 id="help-title">
            How can we <em>help you?</em>
          </h1>
          <div role="search" className="help-search">
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="7.5" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              type="search"
              ref={search}
              value={query}
              aria-label="Search questions and answers"
              aria-controls="help-results"
              placeholder="Search by topic or question…"
              onChange={(event) => updateSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') clearSearch();
              }}
            />
            {query && (
              <button onClick={clearSearch} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="help-library" aria-label="Browse answers">
        <aside>
          <p className="help-label">Browse by topic</p>
          <TopicTabs labels={labels} selected={topic} onSelect={selectTopic} />
        </aside>
        <div role="tabpanel" id="help-results" aria-labelledby={`topic-${topic}`}>
          <div className="help-title">
            <h2>{topic === allTopics ? 'Search results' : labels[topic]}</h2>
            <span role="status">
              {results.length} {results.length === 1 ? 'question' : 'questions'}
            </span>
          </div>
          <div key={topic}>
            {results.map((item, index) => (
              <Question
                key={item.question}
                item={item}
                index={index}
                expanded={openQuestion === item.question}
                onToggle={() => setOpenQuestion(openQuestion === item.question ? null : item.question)}
              />
            ))}
            {!results.length && (
              <div className="help-empty">
                <h3>No matching questions</h3>
                <p>Try a shorter phrase like “room” or “payment”, or browse another topic.</p>
                {topic !== allTopics && (
                  <button onClick={() => selectTopic(allTopics)}>Search all topics</button>
                )}
                <button onClick={clearSearch}>Clear search</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="help-support" data-reveal>
        <div className="help-photo">
          <img
            src="/films/courtyard.webp"
            srcSet="/films/courtyard-wide.webp 720w, /films/courtyard.webp 1280w"
            alt="A Jaipur courtyard with a reflecting pool"
            loading="lazy"
          />
        </div>
        <div>
          <p className="help-label">A closer look</p>
          <h2>
            Still have <em>questions?</em>
          </h2>
          <p>
            See how a booking moves from reception to housekeeping and billing. Explore the screens your
            team would use, or bring a specific scenario to a demo.
          </p>
          <a href="/features">
            Explore the features <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      <section className="help-contact">
        <div data-reveal>
          <h2>
            Let’s talk about <em>your hotel.</em>
          </h2>
          <div>
            <a href="/contact">Contact Us</a>
            <button onClick={openDemo}>
              Get Started <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
