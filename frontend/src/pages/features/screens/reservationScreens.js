// Booking ke steps isi order mein dikhte hain. Screenshot ka naam screen ki ID se banta hai.
const screens = [
  {
    id: 'bookings',
    title: 'Reservations',
    summary:
      'Review upcoming arrivals, guests currently staying and completed stays from the booking list',
    actions: [
      'Search for a reservation and filter the results by booking status',
      'Open a booking to review the guest, assigned room and arrival and departure dates',
      'Start a new reservation for an individual guest or a group',
    ],
  },
  {
    id: 'guest',
    title: 'Reservation Guest',
    summary:
      'Connect a guest profile to a single room or keep several room bookings together under one group reservation',
    actions: [
      'Find a returning guest by name or phone number, or create a new profile',
      'Enter check-in and check-out dates, count adults and children, and review the total nights',
      'Search by room number or filter by room type to find a room that fits the stay',
    ],
  },
  {
    id: 'calendar',
    title: 'Reservation Calendar',
    summary:
      'Compare room availability across dates before confirming a stay\nSwitch between Room Matrix, Timeline and Availability to plan around existing bookings',
    actions: [
      'Choose a start date and viewing period, or jump back to today',
      'Compare available, booked and blocked rooms, then select available rooms to start a reservation',
      'Print the matrix, save it as a PDF or export it to Excel for your team',
    ],
  },
];

export default screens.map((screen) => ({ ...screen, image: `/reservations/${screen.id}.webp` }));
