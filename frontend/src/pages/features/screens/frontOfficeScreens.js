// Front office ki har screen ki ID public/front-office ki WebP file se milni chahiye.
const screens = [
  {
    id: 'front-desk',
    title: 'Front Desk Overview',
    summary: 'See who’s arriving, who’s leaving and how many rooms are ready',
    actions: ['Compare occupied and available rooms', 'Open reservations, the calendar or Room Rack'],
  },
  {
    id: 'check-in',
    title: 'Check-in Management',
    summary: 'Find the next arrival and review the booking before check-in',
    actions: [
      'Switch between arrivals, pending check-ins and in-house guests',
      'Search by guest, room or booking',
    ],
  },
  {
    id: 'guest',
    title: 'Check-in Guest',
    summary: 'Set up a stay for one room or a group of rooms',
    actions: [
      'Look up a guest by name or phone, or create a new profile',
      'Enter dates and guest counts, then choose a room and rate plan',
    ],
  },
  {
    id: 'check-out',
    title: 'Check-out Management',
    summary: 'Review today’s departures and spot stays past their check-out date',
    actions: [
      'Find an active stay and review its check-out options',
      'Run automatic check-out from the departures screen',
    ],
  },
  {
    id: 'room-rack',
    title: 'Room Rack',
    summary: 'Check which rooms are available for the guest’s actual stay dates',
    actions: [
      'Search by room number or type and filter by floor',
      'See reserved, occupied, cleaning and maintenance status',
    ],
  },
];

export default screens.map((screen) => ({ ...screen, image: `/front-office/${screen.id}.webp` }));
