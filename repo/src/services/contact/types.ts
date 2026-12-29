import type { ContactPhoneValue } from "./phone";

export interface ContactsBlock {
  address?: string;
  translation?: { address?: Record<string, string> };
  phone?: ContactPhoneValue;
  email?: string;
  location?: { lat?: string | number; long?: string | number };
}
