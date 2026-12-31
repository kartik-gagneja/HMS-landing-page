// Search aur topic list dono ko ek hi jawab mile, isliye sawaal aur jawab saath rakhe hain.
export const topics = [
  {
    title: 'General Information',
    questions: [
      [
        'What is StayMatrix?',
        'StayMatrix is a hotel management system that connects reservations, guest records, room operations and billing\nFor example, reception can find an arriving guest’s booking, check room readiness and later review charges for that same stay',
      ],
      [
        'Which teams can use StayMatrix?',
        'Front desk staff manage arrivals and departures, housekeeping teams track cleaning, and maintenance staff follow repair tickets\nRestaurant teams manage orders and menus\nManagers and accounting staff can review invoices and performance reports according to their access',
      ],
      [
        'What is the difference between the Platform and Features pages?',
        'Platform explains how a stay moves between hotel teams\nFeatures shows the actual application screens, with examples of tasks such as booking several rooms, assigning cleaning work or reviewing payments\nSelect a preview to enlarge it',
      ],
      [
        'Can I manage guest profiles separately from reservations?',
        'Yes\nThe guest directory keeps contact details and booking history together\nSearch by name or phone before creating a profile, then select that guest when making a new reservation\nThis helps keep repeat visits under the same record',
      ],
    ],
  },
  {
    title: 'Reservations & Front Office',
    questions: [
      [
        'How do I check room availability for a future stay?',
        'Open Room Rack and choose the check-in and check-out dates\nSearch by room number or type, or filter by floor\nA room occupied today may be available for a future visit\nUse the Reservation Calendar to compare availability across several days',
      ],
      [
        'Can I reserve several rooms for one group?',
        'Yes\nStart a new reservation and select Multiple rooms\nChoose the guest, enter the stay dates and party size, then select the rooms and review their rates\nThe room bookings are kept together under a reservation group',
      ],
      [
        'What can guests do on the online booking page?',
        'Guests can enter their dates, specify rooms, adults and children, and compare available room types and prices\nThey can select rooms and review the combined amount\nThe current online flow stops at room selection, so guests should confirm the reservation with the hotel',
      ],
      [
        'How does reception handle check-in and check-out?',
        'Check-in Management separates today’s arrivals, pending check-ins and in-house guests\nSearch by guest, room or booking to open the stay\nAt departure, use Check-out Management to review expected departures, active stays and overdue check-outs before choosing an action',
      ],
      [
        'When should I use the calendar instead of Room Rack?',
        'Use the calendar to compare booked, available and blocked rooms over a date range\nSwitch to Room Rack when you need a particular room or floor, or want to check cleaning and maintenance status before handing over a key',
      ],
    ],
  },
  {
    title: 'Billing & Payments',
    questions: [
      [
        'Where can I find an invoice or an outstanding balance?',
        'Open Billing and choose Invoices\nSelect the invoice for the stay to review charges and the balance due\nSwitch to Payments to check recorded transactions and their status before following up with the guest',
      ],
      [
        'How do I check whether a payment was completed?',
        'In Billing, open Payments and filter by transaction status\nReview the amount, payment method and status for the relevant record\nThe presence of an invoice alone does not establish that a payment was received',
      ],
      [
        'Can room-service orders be charged to a guest’s stay?',
        'Yes\nWhen creating a restaurant order, select the checked-in guest and verify the room\nAdd the menu items and quantities\nAt checkout, review the dining charges alongside the room charges on the invoice',
      ],
      [
        'How do rate plans work?',
        'Rate plans define room pricing, meal inclusions and cancellation rules\nYou can configure seasonal rates, search by plan name or code and filter by room type or status\nCheck that the plan is active before selecting it for a booking',
      ],
    ],
  },
  {
    title: 'Hotel Operations',
    questions: [
      [
        'How can I tell whether a room is ready after checkout?',
        'Check the room status in Room Rack and review any housekeeping tasks or maintenance tickets for that room\nA vacant room may still need cleaning or repairs\nConfirm the work is complete before assigning it to the next guest',
      ],
      [
        'How do I assign housekeeping tasks?',
        'Create a task for the room, choose the housekeeping employee and track the task from Pending to In Progress or Completed\nA task needs an assigned employee before it can move beyond Pending\nFilter by status to find unfinished work',
      ],
      [
        'How do I report and follow up on a repair?',
        'In Maintenance, choose Report a fault, select the room and describe the problem\nAdd any details the repair team needs\nFollow the ticket through Open, In Progress and Resolved, then check the resulting room status',
      ],
      [
        'Why can’t I add an item to the restaurant menu?',
        'Each item needs an active category\nOpen Categories in Menu Management and create or restore a category first\nReturn to Items to add the dish, assign its category and set the price',
      ],
      [
        'How does StayMatrix flag low inventory?',
        'Each supply has a unit of measure, a current quantity and a reorder level\nThe item is flagged when its quantity reaches or falls below that level\nUse the low-stock filter and review stock movements before deciding how much to order',
      ],
    ],
  },
  {
    title: 'Security & Access',
    questions: [
      [
        'Who can create accounts and change user roles?',
        'Administrators can create accounts, assign roles and change account status\nManagers can review the account list\nIf you need access to a different part of the system, ask your hotel administrator to review your assigned role',
      ],
      [
        'What is the difference between an employee and a user?',
        'An employee record contains work details such as department, job role and joining date\nA user account controls sign-in and access to the application\nAdding someone to the staff directory is separate from giving them a login',
      ],
      [
        'What should I do when a staff member leaves?',
        'Ask an administrator to disable the person’s user account\nUpdate their employment status separately in the staff directory\nReviewing both records helps keep sign-in access and the staff list aligned',
      ],
      [
        'Why can’t I change my own administrator role?',
        'The system prevents you from changing your own role\nIt also prevents the last active administrator from being disabled or demoted\nAsk another administrator to review the change and make sure someone will retain administrative access',
      ],
    ],
  },
  {
    title: 'Reports & Getting Started',
    questions: [
      [
        'Which figures can I review in Reports & Analytics?',
        'Choose a reporting period to review billed revenue, room and food charges, taxes, discounts, occupancy and guest activity\nAverage daily rate shows the average room rate sold, while revenue per available room also reflects how much inventory was occupied',
      ],
      [
        'Why does my report exclude the final date?',
        'The From date is included and the To date is excluded\nTo report on all of June, select June 1 as From and July 1 as To\nCheck the displayed number of days before comparing two periods',
      ],
      [
        'Why are billed revenue and payments collected different?',
        'Billed revenue reflects invoices raised in the selected period\nPayments collected reflect completed payments during that period, which may relate to earlier invoices\nOutstanding balances show what is owed now across stays\nA payment made after the reporting period can explain a difference',
      ],
      [
        'Where should I start exploring StayMatrix?',
        'Start with Front Office on the Features page\nFollow a reservation through room selection, check-in and checkout, then open Billing to see how charges are reviewed\nFor a team walkthrough, choose one familiar scenario, such as a group arrival',
      ],
      [
        'How do I request a demo?',
        'Choose Book a Demo and share your property details and the workflow you want to explore',
      ],
    ],
  },
];
