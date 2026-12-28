// Billing, rates aur reports ki ID se public/finance mein screenshot ka naam banta hai.
const screens = [
  {
    id: 'billing',
    title: 'Billing & Payments',
    summary:
      'Use the invoice directory to review what guests have been billed, then check payments to see what has been collected and what is still due',
    actions: [
      'Review generated invoices and identify balances that still need attention',
      'Open the invoice to review charges and the outstanding balance',
      'Filter payments by status and check the amount and payment method for each transaction',
    ],
  },
  {
    id: 'rates',
    title: 'Rates & Plans',
    summary:
      'Set room prices and define what each rate includes\nFor example, offer a room-only plan and a breakfast-inclusive plan for the same room type',
    actions: [
      'Create a rate plan with meal inclusions and cancellation rules',
      'Set seasonal prices for dates when the standard rate changes',
      'Search by plan name or code and filter by room type or status to see which plans are available for booking',
    ],
  },
  {
    id: 'reports',
    title: 'Reports & Analytics',
    summary:
      'Compare billed revenue with payments collected and room occupancy\nChoose a reporting period to see how stays and sales contributed to the total',
    actions: [
      'Select the first day to include and the first day to exclude\nFor all of June, choose June 1 through July 1',
      'Review room and food revenue, GST and discounts alongside the total billed amount',
      'Compare collections for the period with the current outstanding balance across all stays\nCheck occupancy, average daily rate and revenue per available room',
    ],
  },
];

export default screens.map((screen) => ({ ...screen, image: `/finance/${screen.id}.webp` }));
