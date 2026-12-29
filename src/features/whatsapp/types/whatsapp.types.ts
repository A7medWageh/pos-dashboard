/** Payload of `GET /whats-app/account/status`, verified against the live dashboard. */
export interface WhatsAppProfile {
  id?: number | string;
  name?: string;
  phone?: string;
  /** The live API spells `avatar` this way; kept verbatim. */
  avater?: string;
  [key: string]: unknown;
}

export interface WhatsAppQrCode {
  base64?: string | null;
  code?: string | null;
  pairing_code?: string | null;
}

export interface WhatsAppStatusBody {
  is_connected?: boolean;
  needs_scan?: boolean;
  profile?: WhatsAppProfile | null;
  qr_code?: WhatsAppQrCode | null;
  status?: string;
  status_label?: string;
  status_value?: string;
}

/** Normalized session consumed by the page. */
export interface WhatsAppSession {
  profile: WhatsAppProfile | null;
  /** `online` | `offline` | `QRCODE` | `CLOSED` (live status map keys). */
  status: string;
  statusLabel?: string;
  statusValue?: string;
  isConnected: boolean;
  needsScan: boolean;
  /** Fully-qualified image URL (data URL) or null when the API has no QR. */
  qr: string | null;
  raw: WhatsAppStatusBody;
}
