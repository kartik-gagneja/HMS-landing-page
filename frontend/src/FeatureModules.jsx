
// Only the HMS features supplied in the brief are shown here.
export const featureGroups = [
  ['◫', 'Dashboard Overview', 'A clear snapshot of the hotel at a glance.'],
  ['▤', 'Front Desk Overview', 'Keep the front desk view focused and organized.'],
  ['↗', 'Reservations', 'Review and manage hotel reservations in one place.'],
  ['✓', 'Check-in Management', 'Keep check-in progress easy for the front desk team.'],
  ['↩', 'Check-out Management', 'Track check-outs with a simple, focused workflow.'],
  ['▦', 'Reservation Calendar', 'See reservation timing and availability visually.'],
  ['▥', 'Room Rack', 'Get a clear view of rooms and their current status.'],
  ['₹', 'Finance & Insights', 'Review invoices, room rates and hotel revenue.'],
  ['⌂', 'Hotel Operations', 'Coordinate guest service, dining, supplies and room care.'],
  ['⚙', 'Administration', 'Manage the administrative area of the application.'],
];

const moduleGroups = [
  { title: 'Front Office & Reservations', copy: 'The daily front-office workspace for managing the guest journey and room movement.', items: ['Front Desk Overview', 'Reservations', 'Check-in Management', 'Check-out Management', 'Reservation Calendar', 'Room Rack'], icon: '▦', tone: 'green' },
  { title: 'Finance & Insights', copy: 'Track payments against invoices, manage seasonal room rates and compare billed revenue with occupancy.', items: ['Billing & Payments', 'Rates & Plans', 'Reports & Analytics'], icon: '₹', tone: 'violet' },
  { title: 'Hotel Operations', copy: 'Connect guest records and room service with the teams that prepare rooms, replenish supplies and handle repairs.', items: ['Guests', 'Restaurant', 'Menu Management', 'Housekeeping', 'Inventory', 'Maintenance'], icon: '⌂', tone: 'peach' },
  { title: 'Administration', copy: 'A clear administrative workspace based on the management capabilities available in HMS.', items: ['Administrative management capabilities'], icon: '⚙', tone: 'blue' },
];

function MiniPreview({ icon, items, tone }) {
  return <div className={`mini-preview ${tone}`}><div className="preview-top"><span>{icon}</span><i /><i /><i /></div><div className="preview-body"><aside><b /><b /><b /><b /></aside><div><span className="preview-line wide" /><span className="preview-line" /><div className="preview-boxes"><i /><i /><i /></div><div className="preview-list">{items.slice(0, 3).map((item) => <span key={item}><b />{item}</span>)}</div></div></div></div>;
}

export default function FeatureModules() {
  return <>
    <section id="feature-directory" className="hms-features section-light">
      <div className="hms-section-heading"><span className="section-kicker">SECTION 4 / HMS FEATURES</span><h2>The tools your hotel<br /><em>uses every day.</em></h2><p>Explore the actual HMS areas that keep your property organized—from the dashboard to administration.</p></div>
      <div className="hms-feature-grid">{featureGroups.map(([icon, title, copy], index) => <article className="hms-feature-card" id={`hms-tool-${index}`} tabIndex={-1} key={title}><span className="hms-feature-icon">{icon}</span><span className="hms-feature-number">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{copy}</p><div className="feature-spark"><i /><i /><i /><i /></div></article>)}</div>
    </section>

    <section id="hms-modules" className="hms-modules section-dark">
      <div className="hms-section-heading dark-heading"><span className="section-kicker light">SECTION 5 / MODULE SHOWCASE</span><h2>One connected view<br /><em>of your hotel.</em></h2><p>Four focused areas built around the workflows already present in your HMS.</p></div>
      <div className="module-stack">{moduleGroups.map((module, index) => <article className={`module-row ${index % 2 ? 'reverse' : ''}`} key={module.title}><MiniPreview {...module} /><div className="module-text"><span className="module-index">0{index + 1} / HMS MODULE</span><h3>{module.title}</h3><p>{module.copy}</p><ul>{module.items.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul></div></article>)}</div>
    </section>
  </>;
}
