export const enquiryTypes = ['Product enquiry', 'Request a demo', 'Pricing', 'Technical support', 'Other'];

// Validate the local part and each DNS label separately to reject empty labels.
function validEmail(email) {
  const [local, domain, extra] = email.split('@');
  return extra === undefined && local.length <= 64 &&
    /^[a-z0-9_!#$%&'*+/=?^{}|~.-]+$/i.test(local) &&
    !/^\.|\.$|\.\./.test(local) && /\.[a-z]{2,63}$/i.test(domain || '') &&
    domain.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

function validPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  const format = /^\+?(?:\d|\(\d+\))(?:[ .-]?(?:\d|\(\d+\)))*$/;
  return phone.length <= 30 && format.test(phone) && !phone.startsWith('+0')
    && digits.length >= 7 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
}

export function validateEnquiry(values) {
  const errors = {};
  const field = key => typeof values?.[key] === 'string' ? values[key].trim() : '';
  const name = field('hotelName');
  const email = field('email');
  const phone = field('phone');
  const message = field('message');

  const invalidLine = /[\x00-\x1f\x7f]/;
  if (values?.contactName !== undefined || values?.rooms !== undefined) {
    const contactName = field('contactName');
    if (!contactName || contactName.length > 100 || invalidLine.test(contactName))
      errors.contactName = 'Enter your name (up to 100 characters).';
    if (!['1\u201325 rooms', '26\u201375 rooms', '76\u2013150 rooms', '150+ rooms'].includes(values.rooms))
      errors.rooms = 'Select a room count.';
  }
  if (!name || name.length > 120 || invalidLine.test(name)) errors.hotelName = 'Enter your hotel or business name (up to 120 characters).';
  if (!email || email.length > 254 || !validEmail(email))
    errors.email = 'Enter a valid business email address.';
  if (!validPhone(phone))
    errors.phone = 'Enter a valid phone number with 7 to 15 digits.';
  if (!enquiryTypes.includes(values?.type)) errors.type = 'Select an enquiry type.';
  if (!message || message.length < 10 || message.length > 3000 || message.includes('\0'))
    errors.message = 'Write a message between 10 and 3,000 characters.';
  return errors;
}
