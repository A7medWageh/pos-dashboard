export type {
  AdvantageApiItem,
  AdvantageCard,
  AdvantageCardView,
  AdvantageItem,
  AdvantagePaginate,
} from "./types";

export {
  advantagesListUrl,
  parseAdvantagesList,
  requestAdvantagesList,
} from "./api";

export {
  advantageDescription,
  advantageTitle,
  normalizeAdvantageIconifyId,
  resolveAdvantageIcon,
  toAdvantageCard,
} from "./mappers";
