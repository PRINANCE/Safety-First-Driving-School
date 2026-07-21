export const WHATSAPP_NUMBER_INTL = "27686526045"; // +27 68 652 6045
export const WHATSAPP_DISPLAY = "068 652 6045";

export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER_INTL}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DEFAULT_WA_MESSAGE =
  "Hi Safety First Driving School, I'd like to book a driving lesson.";
