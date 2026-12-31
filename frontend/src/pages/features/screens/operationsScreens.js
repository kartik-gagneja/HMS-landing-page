// Alag departments yahan se ID ke zariye apni screen aur uske steps lete hain.
const screens = [
  {
    id: 'guests',
    title: 'Guests',
    summary:
      'Keep each guest’s contact details and booking history together so the front desk can recognize returning visitors',
    actions: [
      'Search by name or phone number before adding a new guest',
      'Record contact details, address and identification in the guest profile',
      'Review earlier bookings when a guest returns or asks about a previous stay',
    ],
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    summary:
      'Take room-service orders, follow their progress in the kitchen and charge the correct guest stay',
    actions: [
      'Select a checked-in guest and confirm the room before adding items',
      'Choose available dishes by category and enter the quantity for each item',
      'Filter orders by status to see which ones still need attention',
    ],
  },
  {
    id: 'menu-management',
    title: 'Menu Management',
    summary:
      'Keep the food and beverage menu up to date so the team taking orders knows what the kitchen can serve',
    actions: [
      'Create categories and set the order in which they appear',
      'Assign each item to an active category and set its price',
      'Filter by category to update prices or mark a sold-out dish as unavailable',
    ],
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping',
    summary:
      'Coordinate cleaning between departures and arrivals\nEach task connects a room with the staff member responsible for preparing it',
    actions: [
      'Create a cleaning task for the room that needs attention',
      'Assign the task to a member of the housekeeping team',
      'Filter tasks by status to check which rooms still need work before check-in',
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory',
    summary:
      'Track hotel supplies such as linen, toiletries and cleaning products\nSee what is on hand and which items need replenishment',
    actions: [
      'Add an item, choose its unit of measure and set a reorder level',
      'Record stock received or issued, including the quantity and reason for the change',
      'Filter for low stock and review movements before placing a new order',
    ],
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    summary:
      'Track room faults from the first report through repair and see how the work affects availability for guests',
    actions: [
      'Select the room, describe the fault and add notes for the repair team',
      'Filter tickets by status to find open issues and follow up on repairs',
      'Update the ticket after repairs and check the room’s status before assigning it to a guest',
    ],
  },
];

export default screens.map((screen) => ({ ...screen, image: `/operations/${screen.id}.webp` }));
