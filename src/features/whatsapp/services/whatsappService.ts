import { apiGet, apiPost } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { WhatsAppQrCode, WhatsAppSession, WhatsAppStatusBody } from '../types/whatsapp.types';

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toQrCode = (value: unknown): WhatsAppQrCode | null => (isRecord(value) ? value : null);

/** Live renders `qr.startsWith('data:') ? qr : 'data:image/png;base64,' + qr`. */
export const normalizeQrImage = (value: unknown): string | null => {
  if (typeof value !== 'string' || value === '') return null;
  return value.startsWith('data:') ? value : `data:image/png;base64,${value}`;
};

const mapSession = (body: WhatsAppStatusBody | null | undefined): WhatsAppSession => {
  const record = isRecord(body) ? body : {};
  const profile = isRecord(record.profile) ? record.profile : null;
  const status = typeof record.status === 'string' && record.status !== '' ? record.status : 'offline';
  const qr = normalizeQrImage(toQrCode(record.qr_code)?.base64);

  return {
    profile,
    status,
    statusLabel: typeof record.status_label === 'string' ? record.status_label : undefined,
    statusValue: typeof record.status_value === 'string' ? record.status_value : undefined,
    isConnected: record.is_connected === true || status === 'online',
    needsScan: record.needs_scan === true,
    qr,
    raw: record as WhatsAppStatusBody,
  };
};

export const whatsappService = {
  async getSession(): Promise<WhatsAppSession> {
    const body = await apiGet<WhatsAppStatusBody>(API_ENDPOINTS.WHATSAPP.STATUS);
    const session = mapSession(body);
    // Live falls back to the dedicated QR endpoint while offline without an inline QR.
    if (session.status === 'offline' && !session.qr) {
      return { ...session, qr: await whatsappService.getQrCode() };
    }
    return session;
  },

  async getQrCode(): Promise<string | null> {
    try {
      const body = await apiGet<{ qr?: string | null }>(API_ENDPOINTS.WHATSAPP.QR_CODE);
      return normalizeQrImage(body?.qr);
    } catch {
      return null;
    }
  },

  async logout(): Promise<void> {
    await apiPost(API_ENDPOINTS.WHATSAPP.LOGOUT);
  },
};
