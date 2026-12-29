export type { ContactsBlock } from "./types";
export type { ContactPhoneObject, ContactPhoneValue } from "./phone";
export {
  formatContactPhoneDisplay,
  parseContactPhoneParts,
  whatsappDigits,
  whatsappHref,
  whatsappHrefFromContactPhone,
} from "./phone";

export {
  buildContactRows,
  contactAddressText,
  contactMapEmbedUrl,
  type ContactRow,
  type ContactRowKind,
} from "./mappers";
