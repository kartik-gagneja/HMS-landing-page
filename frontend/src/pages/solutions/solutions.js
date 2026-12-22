// Each workflow links to a real module or sub-view in the Features tour.
export const solutions = [
  {
    id: 'front-desk',
    title: 'Front Desk Operations',
    module: 'front-office',
    photo: 'office',
    alt: 'A reception desk in a bright hotel lobby',
    scenario: 'An early arrival meets a late checkout.',
    challenge:
      'A family arrives while their room is still occupied. Reception needs an alternative that is ready now and free for the entire stay.',
    response:
      'Find the reservation, check stay dates in the calendar and use Room Rack to compare available rooms by floor and type. Review cleaning status before assigning a room and checking the family in.',
    benefit:
      'The desk can offer a realistic choice without promising a room that another guest has booked.',
    steps: [
      [
        'Find the stay',
        'Search arrivals by guest, room or booking. Confirm dates and party size before choosing a room.',
      ],
      [
        'Allocate a room',
        'Check availability for the full date range, review room readiness and complete check-in.',
      ],
      [
        'Manage departure',
        'Review today’s departures and overdue stays. Open the booking to check the balance and complete checkout.',
      ],
    ],
  },
  {
    id: 'guest-experience',
    title: 'Guest Experience',
    module: 'guests',
    photo: 'guests',
    alt: 'A guest receiving a room key at reception',
    scenario: 'A familiar guest. A new receptionist.',
    challenge:
      'A returning guest asks for a room like the one they had last time. A second profile would split their history and leave the next shift searching again.',
    response:
      'Search the guest directory by name or phone, verify the match and review previous bookings. Use the existing profile for the new reservation and check whether a similar room is available.',
    benefit:
      'Staff can offer a more personal welcome while keeping repeat visits together in one record.',
    steps: [
      [
        'Identify the guest',
        'Check possible matches before creating a new profile. Verify contact details with the guest.',
      ],
      [
        'Review the history',
        'Look up earlier stays and ask which parts of the previous visit the guest would like to repeat.',
      ],
      [
        'Tailor the stay',
        'Compare available rooms and record the guest’s current request with the booking.',
      ],
    ],
  },
  {
    id: 'revenue',
    title: 'Revenue & Billing',
    module: 'billing',
    photo: 'billing',
    alt: 'A guest presenting a payment card at the hotel desk',
    scenario: 'The invoice and the payment tell different stories.',
    challenge:
      'A guest questions a charge at checkout. The desk needs to distinguish the booked rate, dining charges and payments already received.',
    response:
      'Review the rate plan and invoice breakdown, then compare payment amounts, methods and statuses. An administrator, manager or accountant can mark a completed payment as fully refunded and record the required reason.',
    benefit:
      'Staff can explain the balance clearly, and finance can distinguish billed revenue from collections and recorded refunds.',
    steps: [
      [
        'Check the rate',
        'Review seasonal pricing, meal inclusions and the rate plan selected for the stay.',
      ],
      [
        'Reconcile charges',
        'Compare the invoice with recorded payments and verify any outstanding amount before collecting more.',
      ],
      [
        'Review adjustments',
        'For a full refund, an authorized user records the reason against the completed payment. Check the refunded status in Payments.',
      ],
    ],
  },
  {
    id: 'restaurant',
    title: 'Restaurant Operations',
    module: 'restaurant',
    photo: 'restaurant',
    alt: 'A server carrying two plates from the kitchen',
    scenario: 'Dinner is served. Whose bill is it on?',
    challenge:
      'A room-service order taken over the phone can reach the kitchen with an outdated price or end up on the wrong stay.',
    response:
      'Maintain menu items, categories, availability and prices in Menu Management. Select a checked-in guest for the order, enter quantities and track the kitchen’s progress through service.',
    benefit:
      'The kitchen and reception can trace a dining charge to the same order when the guest checks out.',
    steps: [
      [
        'Prepare the menu',
        'Assign items to active categories and update prices or availability when the kitchen changes its offering.',
      ],
      [
        'Take the order',
        'Confirm the guest and room, then select available items and quantities for that stay.',
      ],
      [
        'Follow service',
        'Move the order from pending to preparing and served. Review dining charges on the guest’s bill.',
      ],
    ],
  },
  {
    id: 'room-care',
    title: 'Housekeeping & Maintenance',
    module: 'housekeeping',
    photo: 'care',
    alt: 'A housekeeper preparing a bed for the next guest',
    scenario: 'The room is clean. The shower still leaks.',
    challenge:
      'A completed cleaning task can hide a separate repair that still needs attention. Reception needs to know about both before the next arrival.',
    response:
      'Assign a room cleaning task to housekeeping and log the fault separately with maintenance. Track each status, review repair notes and check Room Rack before offering the room.',
    benefit:
      'Reception can distinguish a finished clean from a room that is ready to occupy, reducing last-minute room changes.',
    steps: [
      [
        'Plan the clean',
        'Use expected departures to prioritize rooms. Create tasks, assign staff and review pending work.',
      ],
      [
        'Report the fault',
        'Select the room, describe the problem and add details that will help the repair team.',
      ],
      [
        'Verify readiness',
        'Check that cleaning is complete, the repair is resolved and room availability reflects the outcome.',
      ],
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    module: 'inventory',
    photo: 'stock',
    alt: 'Clean hotel linen organized on storage shelves',
    scenario: 'A full weekend. A nearly empty linen shelf.',
    challenge:
      'Deliveries and supplies issued to staff happen on different shifts. A count taken yesterday may no longer be useful when it is time to reorder.',
    response:
      'Set an opening quantity, unit of measure and reorder level for each supply. Record incoming and outgoing stock with a reason, then review the item’s movement history.',
    benefit:
      'The team can identify shortages earlier and check why a count changed before placing another order.',
    steps: [
      [
        'Set a baseline',
        'Add the item and supplier, choose a unit and set the minimum quantity that should trigger a low-stock flag.',
      ],
      [
        'Record movements',
        'Enter the quantity received or issued and explain the adjustment so the next shift has context.',
      ],
      [
        'Review low stock',
        'Filter for items at or below their reorder level. Review recent movements before deciding how much to buy.',
      ],
    ],
  },
  {
    id: 'staff',
    title: 'Staff & Administration',
    module: 'administration',
    photo: 'team',
    alt: 'A hotel employee delivering fresh linen to a room',
    scenario: 'A new role needs different access.',
    challenge:
      'An employee changes departments. Updating a job title alone leaves the person’s sign-in permissions unchanged.',
    response:
      'Keep department, role and employment details in the staff directory. Administrators manage user accounts separately, assigning an appropriate role or disabling access when needed.',
    benefit:
      'Managers can keep staffing records current while administrators control who can use each area of the system.',
    steps: [
      [
        'Update the directory',
        'Record the employee’s department and job role. Use department filters to review the team.',
      ],
      [
        'Review permissions',
        'An administrator checks the user account and selects a role suited to the employee’s responsibilities.',
      ],
      [
        'Handle departures',
        'Update the employment record and disable the login separately when a member of staff leaves.',
      ],
    ],
  },
  {
    id: 'intelligence',
    title: 'Business Intelligence',
    module: 'reports',
    photo: 'performance',
    alt: 'A manager reviewing figures alongside a laptop',
    scenario: 'Rooms are full. Why are collections lower?',
    challenge:
      'A busy week can produce strong occupancy without a matching increase in payments. Room rates, discounts and collection dates can all affect the picture.',
    response:
      'Start with the daily dashboard, then select a reporting period. Compare occupancy, average daily rate and revenue per available room with invoices, completed payments and refunds.',
    benefit:
      'Management can decide whether to review pricing, investigate a collection gap or follow up on outstanding balances.',
    steps: [
      [
        'Choose the period',
        'Use the same date range for each comparison. Reports include the start date and exclude the end date.',
      ],
      [
        'Read performance',
        'Compare room and food revenue, tax and discounts. Check room-type performance alongside occupancy.',
      ],
      [
        'Trace the difference',
        'Review collections and refunds by payment method. Outstanding balances reflect what is owed now across stays.',
      ],
    ],
  },
];
