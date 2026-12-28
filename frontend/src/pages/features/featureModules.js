import { modules as navigation } from '../../config/featureLinks';
import frontOffice from './screens/frontOfficeScreens';
import reservations from './screens/reservationScreens';
import operations from './screens/operationsScreens';
import finance from './screens/financeScreens';

// Ek screenshot kai modules mein aa sakta hai. ID se use sahi jagah jodo.
const byId = items => Object.fromEntries(items.map(item => [item.id, item]));
const operationsById = byId(operations);
const { billing, rates, reports } = byId(finance);

const links = byId(navigation);
export const modules = [
  {
    ...links['front-office'],
    photo: 'lake-reception',
    alt: 'lake hotel reception',
    intro:
      'An early arrival needs a room while another guest asks to stay longer\nCheck the day’s movements, find a suitable room and update the stay without losing track of the next arrival',
    screens: frontOffice,
  },
  {
    ...links['reservations'],
    photo: 'lake-suite',
    alt: 'lake hotel suite',
    intro:
      'Guests can explore availability online before they call\nAt the desk, staff can check the same dates, arrange a group stay and keep track of each booking as it moves from confirmation to departure',
    screens: [
      ...reservations,
      {
        id: 'online',
        title: 'Online availability',
        image: '/tour/online.webp',
        summary:
          'Give guests a hotel-branded page where they can check dates and compare their options directly',
        actions: [
          'Choose arrival and departure dates, the number of rooms and the adults and children travelling',
          'Review available room types and rates for the selected stay',
          'Select rooms and check the combined price before arranging the reservation with the hotel',
        ],
      },
    ],
  },
  {
    ...links['guests'],
    photo: 'pink-lounge',
    alt: 'pink hotel lounge',
    intro:
      'A returning guest should feel familiar even when a different person is on duty\nStart with a name or phone number, check earlier visits and connect the next stay to the right profile',
    screens: [
      operationsById.guests,
      {
        id: 'profile',
        title: 'New guest profile',
        image: '/tour/profile.webp',
        summary: 'Create a guest record once, then look it up when the guest books again',
        actions: [
          'Enter the guest’s name and phone number\nReview possible matches before saving a new record',
          'Choose the identification type and enter its number\nAdd an email or address when available',
          'Use the saved profile for a new booking so the guest’s stay history stays together',
        ],
      },
    ],
  },
  {
    ...links['billing'],
    photo: 'desert-reception',
    alt: 'desert hotel reception',
    intro:
      'Set the price before the stay and explain the final bill at checkout\nYour team can review the chosen room rate, check dining charges and see which payments have already been received',
    screens: [billing, rates],
  },
  {
    ...links['restaurant'],
    photo: 'pink-dining',
    alt: 'pink hotel dining',
    intro:
      'When a guest orders dinner, the restaurant and reception need to agree on the room, the order and the price\nKeep the menu current and follow each order from the kitchen to the guest’s bill',
    screens: [operationsById.restaurant, operationsById['menu-management']],
  },
  {
    ...links['housekeeping'],
    photo: 'pink-suite',
    alt: 'pink hotel suite',
    intro:
      'A vacant room may still need cleaning or a repair\nGive each task an owner, follow the work and check the room’s status before handing over a key',
    screens: [operationsById.housekeeping, operationsById.maintenance],
  },
  {
    ...links['inventory'],
    photo: 'desert-suite',
    alt: 'desert hotel suite',
    intro:
      'Fresh towels and toiletries are easy to overlook until a busy weekend\nTrack supplies in the units your staff actually use and see which items have reached their reorder level',
    screens: [
      operationsById.inventory,
      {
        id: 'stock',
        title: 'Stock setup',
        image: '/tour/stock.webp',
        summary:
          'Set up each supply with a clear unit and a starting count so deliveries and daily use are recorded consistently',
        actions: [
          'Choose a unit such as pieces, or add a new unit for supplies measured differently',
          'Enter opening stock and a minimum quantity\nItems are flagged when the count reaches or falls below that level',
          'Record the supplier so the team knows where to reorder',
        ],
      },
    ],
  },
  {
    ...links['administration'],
    photo: 'desert-dining',
    alt: 'desert hotel dining',
    intro:
      'A job title describes a person’s work\nAn account role controls what they can access\nKeep those decisions separate when someone joins the hotel, changes departments or leaves',
    screens: [
      {
        id: 'employees',
        title: 'Staff directory',
        image: '/tour/employees.webp',
        summary: 'Find the people working in each department and keep their employment details current',
        actions: [
          'Add a name, phone number, department, job role and joining date',
          'Filter the directory by department to find colleagues responsible for a task',
          'Update employment status and salary details when a role changes',
        ],
      },
      {
        id: 'users',
        title: 'User accounts',
        image: '/tour/users.webp',
        summary:
          'Administrators decide who can sign in and which areas of the hotel system they can use',
        actions: [
          'Create an account with a name, email and assigned role',
          'Choose access for front desk, housekeeping, restaurant, accounting or management staff',
          'Review active accounts and change roles or disable access when responsibilities change',
        ],
      },
    ],
  },
  {
    ...links['reports'],
    photo: 'lake-lounge',
    alt: 'lake hotel lounge',
    intro:
      'A full hotel and a profitable rate are different measures\nRead occupancy alongside room revenue, collections and guest activity to understand what changed during a busy week',
    screens: [
      reports,
      {
        id: 'activity',
        title: 'Activity & performance',
        image: '/tour/reports.webp',
        summary:
          'Look beyond the total billed amount to see when demand changed and which rooms contributed',
        actions: [
          'Compare new bookings, arrivals, departures and cancellations across the reporting period',
          'Review the revenue trend and compare room types or individual rooms',
          'Check restaurant sales, refunds and collections by payment method when reconciling the period',
        ],
      },
    ],
  },
];

// Purane bookmarks ko naye module par bhejo taaki menu mein duplicate links na banein.
export const previousLinks = {
  'hotel-operations': ['guests'],
  'menu-management': ['restaurant', 'menu-management'],
  maintenance: ['housekeeping', 'maintenance'],
  employees: ['administration'],
  users: ['administration', 'users'],
};
