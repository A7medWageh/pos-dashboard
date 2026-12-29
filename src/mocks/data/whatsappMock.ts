export interface MockWhatsAppState {
  status: 'connected' | 'disconnected' | 'connecting';
  connectedPhone: string;
  connectionType: string;
  lastConnectedAt: string;
  sessionExpiry: string;
  phoneNumber: string;
  webhookUrl: string;
  sessionExpiryHours: number;
  autoReply: boolean;
  notifications: boolean;
}

export const initialWhatsAppState: MockWhatsAppState = {
  status: 'connected',
  connectedPhone: '+966501234567',
  connectionType: 'WhatsApp Business API',
  lastConnectedAt: '2024-12-22 – 14:30',
  sessionExpiry: '24 ساعة',
  phoneNumber: '+966501234567',
  webhookUrl: 'https://api.example.com/webhook/whatsapp',
  sessionExpiryHours: 24,
  autoReply: true,
  notifications: true,
};

