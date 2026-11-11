// EDIT THESE: used by the enquiry section, WhatsApp button and (later) the footer
export const business = {
  name: 'AJA Media & Events Managers',
  phone: '+91 00000 00000',
  whatsapp: '910000000000',          // country code + number, no + or spaces
  email: 'hello@ajaevents.com',
  address: 'Your street, Your city, Andhra Pradesh',
  hours: 'Mon to Sat, 9am to 7pm',
  replyTime: '2 hours',              // shown in the enquiry promise; change to what you can really deliver
}
export const whatsappLink = (text = 'Hi AJA, I would like to plan an event.') =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`