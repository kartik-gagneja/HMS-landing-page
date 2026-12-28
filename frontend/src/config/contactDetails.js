// Jis contact channel ki value business ne nahi di hai, use page par mat dikhao.
const {
  VITE_CONTACT_EMAIL: email,
  VITE_CONTACT_PHONE: phone,
  VITE_OFFICE_ADDRESS: address,
  VITE_BUSINESS_HOURS: hours,
} = import.meta.env;
const socials = [
  ['LinkedIn', import.meta.env.VITE_LINKEDIN_URL],
  ['Instagram', import.meta.env.VITE_INSTAGRAM_URL],
  ['Facebook', import.meta.env.VITE_FACEBOOK_URL],
  ['YouTube', import.meta.env.VITE_YOUTUBE_URL],
].filter(([, href]) => href?.startsWith('https://'));

export { email, phone, address, hours, socials };
