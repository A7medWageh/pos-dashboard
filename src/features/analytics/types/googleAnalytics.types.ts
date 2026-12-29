export type AnalyticsPeriod =
  | '30d'
  | 'today'
  | 'yesterday'
  | '7d'
  | '14d'
  | '90d'
  | '6m'
  | '12m'
  | 'custom';

export interface AnalyticsQuery {
  period: AnalyticsPeriod;
  from?: string;
  to?: string;
}

/** A metric with its previous-period value and growth rate, as returned by the live API. */
export interface AnalyticsStat {
  value: number;
  previous: number;
  growthRate: number;
}

export interface AnalyticsOverview {
  visitors: AnalyticsStat;
  newVisitors: AnalyticsStat;
  sessions: AnalyticsStat;
  pageViews: AnalyticsStat;
  averageSessionDuration: AnalyticsStat;
  bounceRate: AnalyticsStat;
  engagementRate: AnalyticsStat;
}

export interface TrendPoint {
  date: string;
  visitors: number;
  newVisitors: number;
  pageViews: number;
}

export interface UserTypeRow {
  type: string;
  visitors: number;
}

export interface TrafficChannel {
  channel: string;
  visitors: number;
  sessions: number;
}

export interface TrafficSource {
  source: string;
  visitors: number;
  sessions: number;
}

export interface TrafficSourcesData {
  channels: TrafficChannel[];
  sources: TrafficSource[];
}

export interface TopPageRow {
  path: string;
  title: string;
  pageViews: number;
  visitors: number;
}

export interface CountryRow {
  country: string;
  countryCode: string;
  visitors: number;
  sessions: number;
}

export interface DeviceCategoryRow {
  category: string;
  visitors: number;
}

export interface BrowserRow {
  browser: string;
  visitors: number;
  sessions: number;
}

export interface OsRow {
  operatingSystem: string;
  visitors: number;
  sessions: number;
}

export interface DevicesData {
  categories: DeviceCategoryRow[];
  browsers: BrowserRow[];
  operatingSystems: OsRow[];
}

export interface RealtimePage {
  page: string;
  visitors: number;
}

export interface RealtimeAnalytics {
  activeVisitors: number;
  pages: RealtimePage[];
}

export interface AnalyticsSettings {
  isConfigured: boolean;
}
