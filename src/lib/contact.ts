// Official counselling contact used by every WhatsApp button on the site.
// Change the number here and every button updates.

// Country code + number, digits only (wa.me needs the country code: 91 for India).
export const WHATSAPP_NUMBER = "919772201449";

export const WHATSAPP_LABEL = "Summer Internship Counselling";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi, I am interested in the LinuxWorld Summer Internship 2027 programs. Please help me with course details and counselling.";

// Message used when the student is looking at one program.
export const whatsappProgramMessage = (program: string) =>
  `Hi, I am interested in the LinuxWorld Summer Internship 2027 ${program} program. Please help me with course details and counselling.`;

// wa.me opens the WhatsApp app on phones and WhatsApp Web / Desktop on computers.
export const whatsappLink = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
