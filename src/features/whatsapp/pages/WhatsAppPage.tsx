import React from 'react';
import fallbackQr from '@/assets/whatsapp/black-fa22c244.gif';
import { useI18n } from '@/i18n/useI18n';
import { useWhatsAppLogout, useWhatsAppSession } from '../hooks/useWhatsApp';
import '../whatsapp.css';

type IconName = 'pencil' | 'cog' | 'database' | 'dns';

const ICON_PATHS: Record<IconName, string> = {
  pencil:
    'm14.06 9 .94.94L5.92 19H5v-.92L14.06 9m3.6-6c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94l-3.75-3.75Z',
  cog: 'M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97 0-.33-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1 0 .33.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.66Z',
  database:
    'M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4M4 9v3c0 2.21 3.58 4 8 4s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4m0 5v3c0 2.21 3.58 4 8 4s8-1.79 8-4v-3c0 2.21-3.58 4-8 4s-8-1.79-8-4Z',
  dns: 'M4 3h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m0 2v4h16V5H4m6 1h8v2h-8V6M4 13h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2m0 2v4h16v-4H4m6 1h8v2h-8v-2Z',
};

/** Live status map (`defaultSession` chunk): color + mdi icon per status. */
const STATUS_META: Record<string, { color: string; icon: IconName }> = {
  CLOSED: { color: '#B45309', icon: 'cog' },
  QRCODE: { color: '#26C6F9', icon: 'pencil' },
  online: { color: '#15803D', icon: 'database' },
  offline: { color: '#26C6F9', icon: 'pencil' },
};
const DEFAULT_META = { color: '#0D52D6', icon: 'dns' as IconName };

const iconTag = (name: IconName) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d={ICON_PATHS[name]} />
  </svg>
);

const initialsOf = (name?: string): string => {
  if (!name) return '';
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('');
};

export const WhatsAppPage: React.FC = () => {
  const { tk } = useI18n();
  const { data } = useWhatsAppSession();
  const logout = useWhatsAppLogout();

  const profile = data?.profile ?? null;
  const status = data?.status ?? 'offline';
  const online = status === 'online';
  const meta = STATUS_META[status] ?? DEFAULT_META;
  const qr = data?.qr ?? null;
  const chipLabel = online ? tk('online') : tk('scan_qr');

  return (
    <div className="wa-page">
      <div className="wa-row wa-row--center">
        <div className="wa-col">
          <div className="wa-card session-card-bio">
            <div className="wa-card-item" aria-label={profile?.name || undefined} />

            {online ? (
              <div className="wa-card-text wa-card-text--online">
                <span className={`wa-avatar wa-avatar--120${profile?.avater ? '' : ' wa-avatar--tonal'}`}>
                  {profile?.avater ? (
                    <img className="wa-avatar__img" src={profile.avater} alt="" />
                  ) : (
                    <span className="wa-avatar__name">{initialsOf(profile?.name)}</span>
                  )}
                </span>
                {profile ? (
                  <h6 className="wa-phone" dir="ltr">
                    {profile.phone}
                  </h6>
                ) : null}
              </div>
            ) : (
              <div className="wa-card-text wa-card-text--qr">
                <span className="wa-avatar wa-avatar--264">
                  <img className="wa-avatar__img" src={qr ?? fallbackQr} alt="" />
                </span>
              </div>
            )}

            <div className="wa-card-text">
              <span className="wa-chip" style={{ color: meta.color }}>
                <span className="wa-chip__underlay" />
                {chipLabel}
                <span className="wa-chip__append">{iconTag(meta.icon)}</span>
              </span>
            </div>

            <div className="wa-card-text">
              {online ? (
                <button
                  type="button"
                  className="wa-logout"
                  onClick={() => logout.mutate()}
                  disabled={logout.isPending}
                >
                  {tk('logout')}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
