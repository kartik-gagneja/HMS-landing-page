const icons = {
  'Request a demo': 'M3 4h18v13H3z M8 21h8 M12 17v4 M10 8l5 3-5 3z',
  Pricing: 'M3 3h9l9 9-9 9-9-9z M8 8h.01 M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  'Technical support': 'M3 14v-3a9 9 0 0 1 18 0v6a4 4 0 0 1-4 4h-5 M3 11h4v7H5a2 2 0 0 1-2-2z M21 11h-4v7h3',
  hotelName: 'M2 21h20 M5 21V3h14v18 M9 7h1m4 0h1 M9 11h1m4 0h1 M10 21v-5h4v5',
  type: 'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',
  email: 'M3 5h18v14H3z M3 6l9 7 9-7',
  phone: 'M6 3h3l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v3q0 3-3 3C11 21 3 13 3 6q0-3 3-3z',
  lock: 'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
};

export default function ContactIcon({ name }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}
