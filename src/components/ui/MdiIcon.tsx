import React from 'react';
import {
  mdiAccountMultiple,
  mdiAccountOffOutline,
  mdiAccountOutline,
  mdiApps,
  mdiBellOutline,
  mdiCalendarBlankOutline,
  mdiChartBar,
  mdiCheckAll,
  mdiCheckCircleOutline,
  mdiChevronDoubleLeft,
  mdiChevronDoubleRight,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiCircle,
  mdiClose,
  mdiCog,
  mdiCogOutline,
  mdiContentCopy,
  mdiEmailOutline,
  mdiGiftOutline,
  mdiHeartOutline,
  mdiHome,
  mdiKeyboardReturn,
  mdiLaptop,
  mdiLogout,
  mdiMagnify,
  mdiMenu,
  mdiOfficeBuilding,
  mdiOfficeBuildingOutline,
  mdiPhoneOutline,
  mdiPostOutline,
  mdiProgressClock,
  mdiReceiptText,
  mdiReceiptTextOutline,
  mdiRefresh,
  mdiShapeOutline,
  mdiTicketConfirmation,
  mdiTimerSand,
  mdiTray,
  mdiTrendingDown,
  mdiTrendingUp,
  mdiViewDashboard,
  mdiWalletOutline,
  mdiWeatherNight,
  mdiWeatherSunny,
  mdiWhatsapp,
} from '@mdi/js';

const ICONS: Record<string, string> = {
  'account-multiple': mdiAccountMultiple,
  'account-off-outline': mdiAccountOffOutline,
  'account-outline': mdiAccountOutline,
  apps: mdiApps,
  bell: mdiBellOutline,
  'calendar-blank-outline': mdiCalendarBlankOutline,
  'chart-bar': mdiChartBar,
  'check-all': mdiCheckAll,
  'check-circle-outline': mdiCheckCircleOutline,
  'chevron-down': mdiChevronDown,
  'chevron-left': mdiChevronLeft,
  'chevron-right': mdiChevronRight,
  'chevrons-left': mdiChevronDoubleLeft,
  'chevrons-right': mdiChevronDoubleRight,
  circle: mdiCircle,
  close: mdiClose,
  cog: mdiCog,
  'cog-outline': mdiCogOutline,
  'content-copy': mdiContentCopy,
  'email-outline': mdiEmailOutline,
  'gift-outline': mdiGiftOutline,
  'heart-outline': mdiHeartOutline,
  home: mdiHome,
  'keyboard-return': mdiKeyboardReturn,
  laptop: mdiLaptop,
  logout: mdiLogout,
  magnify: mdiMagnify,
  menu: mdiMenu,
  'office-building': mdiOfficeBuilding,
  'office-building-outline': mdiOfficeBuildingOutline,
  'phone-outline': mdiPhoneOutline,
  'post-outline': mdiPostOutline,
  'progress-clock': mdiProgressClock,
  'receipt-text': mdiReceiptText,
  'receipt-text-outline': mdiReceiptTextOutline,
  refresh: mdiRefresh,
  'shape-outline': mdiShapeOutline,
  'ticket-confirmation': mdiTicketConfirmation,
  'timer-sand': mdiTimerSand,
  tray: mdiTray,
  'trending-down': mdiTrendingDown,
  'trending-up': mdiTrendingUp,
  'view-dashboard': mdiViewDashboard,
  'wallet-outline': mdiWalletOutline,
  'weather-night': mdiWeatherNight,
  'weather-sunny': mdiWeatherSunny,
  whatsapp: mdiWhatsapp,
};

export interface MdiIconProps {
  icon: string;
  size?: number;
  className?: string;
}

/** Material Design Icons (official @mdi/js path data), matching the live VIcon set. */
export const MdiIcon: React.FC<MdiIconProps> = ({ icon, size = 24, className }) => {
  const path = ICONS[icon];
  if (!path) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <path d={path} />
    </svg>
  );
};
