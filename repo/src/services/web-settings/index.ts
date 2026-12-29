export type {
  WebSettingsAboutPageBody,
  WebSettingsHomeHeader,
  WebSettingsHomeHeaderBanner,
} from "./types";

export {
  firstLargeBannerSrc,
  getWebSettingHeader,
  pickWebSettingLangField,
} from "./home-header";

export {
  parseWebSettingsBody,
  requestAboutPageWebSettings,
  requestWebSettings,
  requestWebSettingsSection,
  WEB_SETTINGS_PATH,
  WEB_SETTINGS_SECTION_ABOUT_PAGE,
} from "./api";

export {
  getCachedWebSettings,
  peekCachedWebSettings,
} from "./cache";

export {
  extractAboutPage,
  extractCeoMessage,
  pickNestedLocalizedField,
  type AboutPageBannerView,
} from "./about-content";

export {
  extractFooterContacts,
  extractFooterSocial,
  normalizeOutboundUrl,
  telHref,
} from "./footer";
export type { FooterContacts, FooterSocial } from "./footer";
