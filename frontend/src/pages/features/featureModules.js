import { modules as navigation } from '../../config/featureLinks';
import frontOffice from './screens/FrontOfficeTour';
import reservations from './screens/ReservationTour';
import operations from './screens/OperationsTour';
import finance from './screens/FinanceTour';

// Screen ids correspond to the captured HMS views. Different modules can reuse a view.
const operationsById = Object.fromEntries(operations.map((screen) => [screen.id, screen]));
const [billing, rates, reports] = finance;

const links = Object.fromEntries(navigation.map((item) => [item.id, item]));
export const modules = [
  {
    ...links['front-office'],
    photo: 'office',
    alt: 'A hotel reception desk ready for arriving guests',
    intro:
      'An early arrival needs a room while another guest asks to stay longer. Check the day’s movements, find a suitable room and update the stay without losing track of the next arrival.',
    screens: frontOffice,
  },
  {
    ...links['reservations'],
    photo: 'suite',
    alt: 'A sunlit suite with a view across the hills',
    intro:
      'Guests can explore availability online before they call. At the desk, staff can check the same dates, arrange a group stay and keep track of each booking as it moves from confirmation to departure.',
    screens: [
      ...reservations,
      {
        id: 'online',
        title: 'Online availability',
        image: '/tour/online.webp',
        summary:
          'Give guests a hotel-branded page where they can check dates and compare their options directly.',
        actions: [
          'Choose arrival and departure dates, the number of rooms and the adults and children travelling.',
          'Review available room types and rates for the selected stay.',
          'Select rooms and check the combined price before arranging the reservation with the hotel.',
        ],
      },
    ],
  },
  {
    ...links['guests'],
    photo: 'guests',
    alt: 'A receptionist handing a key card to a guest',
    intro:
      'A returning guest should feel familiar even when a different person is on duty. Start with a name or phone number, check earlier visits and connect the next stay to the right profile.',
    screens: [
      operationsById.guests,
      {
        id: 'profile',
        title: 'New guest profile',
        image: '/tour/profile.webp',
        summary: 'Create a guest record once, then look it up when the guest books again.',
        actions: [
          'Enter the guest’s name and phone number. Review possible matches before saving a new record.',
          'Choose the identification type and enter its number. Add an email or address when available.',
          'Use the saved profile for a new booking so the guest’s stay history stays together.',
        ],
      },
    ],
  },
  {
    ...links['billing'],
    photo: 'billing',
    alt: 'A guest presenting a payment card at reception',
    intro:
      'Set the price before the stay and explain the final bill at checkout. Your team can review the chosen room rate, check dining charges and see which payments have already been received.',
    screens: [billing, rates],
  },
  {
    ...links['restaurant'],
    photo: 'restaurant',
    alt: 'A server carrying freshly plated dishes',
    intro:
      'When a guest orders dinner, the restaurant and reception need to agree on the room, the order and the price. Keep the menu current and follow each order from the kitchen to the guest’s bill.',
    screens: [operationsById.restaurant, operationsById['menu-management']],
  },
  {
    ...links['housekeeping'],
    photo: 'care',
    alt: 'A housekeeper preparing a guest room',
    intro:
      'A vacant room may still need cleaning or a repair. Give each task an owner, follow the work and check the room’s status before handing over a key.',
    screens: [operationsById.housekeeping, operationsById.maintenance],
  },
  {
    ...links['inventory'],
    photo: 'stock',
    alt: 'Hotel linen folded and sorted on shelves',
    intro:
      'Fresh towels and toiletries are easy to overlook until a busy weekend. Track supplies in the units your staff actually use and see which items have reached their reorder level.',
    screens: [
      operationsById.inventory,
      {
        id: 'stock',
        title: 'Stock setup',
        image: '/tour/stock.webp',
        summary:
          'Set up each supply with a clear unit and a starting count so deliveries and daily use are recorded consistently.',
        actions: [
          'Choose a unit such as pieces, or add a new unit for supplies measured differently.',
          'Enter opening stock and a minimum quantity. Items are flagged when the count reaches or falls below that level.',
          'Record the supplier so the team knows where to reorder.',
        ],
      },
    ],
  },
  {
    ...links['administration'],
    photo: 'team',
    alt: 'A hotel team member delivering fresh linen',
    intro:
      'A job title describes a person’s work. An account role controls what they can access. Keep those decisions separate when someone joins the hotel, changes departments or leaves.',
    screens: [
      {
        id: 'employees',
        title: 'Staff directory',
        image: '/tour/employees.webp',
        summary: 'Find the people working in each department and keep their employment details current.',
        actions: [
          'Add a name, phone number, department, job role and joining date.',
          'Filter the directory by department to find colleagues responsible for a task.',
          'Update employment status and salary details when a role changes.',
        ],
      },
      {
        id: 'users',
        title: 'User accounts',
        image: '/tour/users.webp',
        summary:
          'Administrators decide who can sign in and which areas of the hotel system they can use.',
        actions: [
          'Create an account with a name, email and assigned role.',
          'Choose access for front desk, housekeeping, restaurant, accounting or management staff.',
          'Review active accounts and change roles or disable access when responsibilities change.',
        ],
      },
    ],
  },
  {
    ...links['reports'],
    photo: 'performance',
    alt: 'A manager comparing figures at a laptop',
    intro:
      'A full hotel and a profitable rate are different measures. Read occupancy alongside room revenue, collections and guest activity to understand what changed during a busy week.',
    screens: [
      reports,
      {
        id: 'activity',
        title: 'Activity & performance',
        image: '/tour/reports.webp',
        summary:
          'Look beyond the total billed amount to see when demand changed and which rooms contributed.',
        actions: [
          'Compare new bookings, arrivals, departures and cancellations across the reporting period.',
          'Review the revenue trend and compare room types or individual rooms.',
          'Check restaurant sales, refunds and collections by payment method when reconciling the period.',
        ],
      },
    ],
  },
];

// Resolve old shared URLs without exposing duplicate entries in the new index.
export const previousLinks = {
  'hotel-operations': ['guests'],
  'menu-management': ['restaurant', 'menu-management'],
  maintenance: ['housekeeping', 'maintenance'],
  employees: ['administration'],
  users: ['administration', 'users'],
};
