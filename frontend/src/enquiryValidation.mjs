export const enquiryTypes = ['Product enquiry', 'Request a demo', 'Pricing', 'Technical support', 'Other'];

export function validateEnquiry(values) {
  const errors = {};
  const name = values.hotelName?.trim();
  const email = values.email?.trim();
  const phone = values.phone?.trim();
  const message = values.message?.trim();

  if (!name || name.length > 120) errors.hotelName = 'Enter your hotel or business name (up to 120 characters).';
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email))
    errors.email = 'Enter a valid business email address.';
  if (!phone || !/^\+?[\d .()-]{7,30}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))
    errors.phone = 'Enter a phone number with 7 to 15 digits.';
  if (!enquiryTypes.includes(values.type)) errors.type = 'Select an enquiry type.';
  if (!message || message.length < 10 || message.length > 3000)
    errors.message = 'Write a message between 10 and 3,000 characters.';
  return errors;
}
