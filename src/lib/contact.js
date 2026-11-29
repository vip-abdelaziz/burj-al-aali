// Helpers for phone / WhatsApp / map links built from (editable) settings.
export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const waHref = (number, text = '') => `https://wa.me/${number.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const mapsLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const mapsEmbed = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
export const DEFAULT_WA_MESSAGE = 'السلام عليكم، أرغب في الاستفسار عن خدمات مؤسسة برج الأعالي للأمن والسلامة.';
