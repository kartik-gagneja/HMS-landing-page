import { useState } from 'react';

// These labels are illustrative UI values, not live hotel statistics.
const roomStatus = [
  ['Available', '18 rooms', 'mint'],
  ['Reserved', '12 rooms', 'violet'],
  ['Occupied', '76 rooms', 'blue'],
  ['Cleaning', '08 rooms', 'peach'],
  ['Maintenance', '02 rooms', 'rose'],
];

const reasons = [
  ['⌘', 'One clear workspace', 'Bring your hotel’s daily work into one focused view.'],
  ['↗', 'Better visibility', 'See the information your team needs without unnecessary friction.'],
  ['✓', 'Consistent workflows', 'Give every team a simple, repeatable way to work.'],
];

const steps = [
  ['01', 'Request a Demo.', 'Tell us a little about your hotel.'],
  ['02', 'Our Team Contacts You.', 'We connect with you to understand your needs.'],
  ['03', 'Explore the HMS.', 'Walk through the areas that matter to your operation.'],
  ['04', 'Receive Your HMS Access.', 'Get the next steps for your HMS workspace.'],
];

export default function InteractiveSections() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const movePreview = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTilt({ x: (event.clientX - box.left - box.width / 2) / 45, y: (event.clientY - box.top - box.height / 2) / 45 });
  };

  return <>
    <section className="dashboard-preview section-dark">
      <div className="preview-heading"><span className="section-kicker light">SECTION 6 / INTERACTIVE PREVIEW</span><h2>A calmer view<br /><em>of your hotel.</em></h2><p>Explore a visual preview of the HMS workspace. Values shown below are illustrative demo data.</p></div>
      <div className="dashboard-stage" onMouseMove={movePreview} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
        <div className="browser-frame" style={{ transform: `perspective(1200px) rotateY(${tilt.x - 4}deg) rotateX(${-tilt.y + 2}deg)` }}>
          <div className="browser-bar"><span className="browser-title">hms / dashboard overview</span><span className="demo-label">DEMO PREVIEW</span><i /><i /><i /></div>
          <div className="preview-screen"><aside><strong>hms<span>.</span></strong><b className="selected" /><b /><b /><b /><b /></aside><div className="screen-content"><div className="screen-head"><span>Good morning <b>✦</b></span><small>DEMO DATA</small></div><div className="screen-stats"><div><small>Occupancy</small><strong>—</strong></div><div><small>Today’s arrivals</small><strong>—</strong></div><div><small>Available rooms</small><strong>—</strong></div></div><div className="screen-chart"><span>Dashboard overview</span><div><i /><i /><i /><i /><i /><i /><i /></div></div></div></div>
        </div>
        <div className="status-float top-float"><b>✓</b><span><strong>Workspace ready</strong><small>Illustrative status</small></span></div>
        <div className="status-float bottom-float"><b>⌁</b><span><strong>Room status</strong><small>5 views available</small></span></div>
      </div>
      <div className="room-status"><div className="status-title"><span>ROOM STATUS</span><small>Illustrative demo data</small></div><div className="room-grid">{roomStatus.map(([name, value, tone]) => <div className={`room-card ${tone}`} key={name}><span className="room-dot" /><strong>{name}</strong><small>{value}</small></div>)}</div></div>
    </section>

    <section className="why-section section-light"><div className="why-heading"><span className="section-kicker">SECTION 7 / WHY CHOOSE HMS</span><h2>Clarity for the work<br /><em>behind every stay.</em></h2><p>Centralized hotel management gives your team a shared place to understand the day and move it forward.</p></div><div className="why-grid">{reasons.map(([icon, title, copy]) => <article className="why-card" key={title}><span className="why-icon">{icon}</span><h3>{title}</h3><p>{copy}</p><span className="why-line" /></article>)}</div></section>

    <section className="how-section section-sage"><div className="how-heading"><span className="section-kicker">SECTION 8 / HOW IT WORKS</span><h2>Four simple steps<br /><em>to get started.</em></h2></div><div className="steps-line">{steps.map(([number, title, copy], index) => <article className="step-card" key={number}><div className="step-number">{number}</div><span className="step-connector" />{index < steps.length - 1 && <span className="step-arrow">→</span>}<h3>{title}</h3><p>{copy}</p></article>)}</div></section>
  </>;
}
