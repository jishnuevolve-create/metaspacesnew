import { DEFAULT_WHATSAPP_MESSAGE, SITE } from '../config/site';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappMessage(serviceName: string) {
  return `Hi Metaspaces, I'm interested in ${serviceName.toLowerCase()} for my home in Bangalore. Could we set up a free consultation?`;
}

export const telUrl = `tel:${SITE.phoneE164}`;
export const mailUrl = `mailto:${SITE.email}`;
