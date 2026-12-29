export type {
  WebsiteSectionItem,
  WebsiteSectionRecord,
} from "./types";

export {
  WEBSITE_SECTIONS_PATH,
  websiteSectionsListUrl,
  parseCoreValuesSection,
  requestCoreValuesSection,
} from "./api";

export {
  sectionLocalizedTitle,
  sectionLocalizedDescription,
  itemLocalizedTitle,
  itemLocalizedDescription,
  coreValuesIconVisualIndex,
  coreValuesIconRing,
} from "./mappers";
