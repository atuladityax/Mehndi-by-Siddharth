import { business } from '../config/business';

export const defaultMessage = 'Hello Siddharth, I found your website and would like to enquire about your mehndi services. Please share your availability and pricing.';
const bridalMessage = 'Hello Siddharth, I am interested in booking bridal mehndi for my wedding. Please share your availability, designs and pricing.';

export function whatsappLink(message = defaultMessage) {
  const number = business.whatsapp.replace(/\D/g, '');
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : '';
}

export function serviceLink(service) {
  const message = service.id === 'bridal'
    ? bridalMessage
    : `Hello Siddharth, I would like to enquire about ${service.name.toLowerCase()}. Please share your availability and pricing.`;
  return whatsappLink(message) || business.justdial;
}

export const emailLink = business.email
  ? `mailto:${business.email}?subject=${encodeURIComponent('Mehndi Booking Enquiry – Mehndi By Siddharth')}`
  : '';
