// Single source for direct-contact details.
// TODO(Mohamed): fill these two values to switch on the WhatsApp button,
// the contact-section links and the calculator WhatsApp CTA.
// Leave empty to keep them hidden — never invent a number or email here.
export const CONTACT_CONFIG = {
  // International format, digits only, e.g. "2126XXXXXXXX"
  whatsappNumber: "",
  email: "",
};

export const whatsappHref = (text: string) =>
  CONTACT_CONFIG.whatsappNumber
    ? `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`
    : "";
