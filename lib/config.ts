// Central config for the dan store.
// WhatsApp number in international format, digits only (no +, no spaces).
export const WHATSAPP = '212649454288';

/** Build a wa.me deep link with a pre-filled message. */
export const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
