import { apiGet, apiPut } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  AnalyticsOverview,
  AnalyticsQuery,
  AnalyticsSettings,
  AnalyticsStat,
  BrowserRow,
  CountryRow,
  DeviceCategoryRow,
  DevicesData,
  OsRow,
  RealtimeAnalytics,
  TopPageRow,
  TrafficSourcesData,
  TrendPoint,
  UserTypeRow,
} from '../types/googleAnalytics.types';

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toNumber = (value: unknown): number => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value.replace(/%/g, '').replace(/,/g, '').trim());
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

/** First present numeric/text field among aliases, mirroring the live widgets' fallbacks. */
const pickText = (row: UnknownRecord, keys: string[]): string => {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === 'string' && value.trim() !== '') return value;
  }
  return '';
};

const pickNumber = (row: UnknownRecord, keys: string[]): number => {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== null) return toNumber(row[key]);
  }
  return 0;
};

const pickRows = (value: unknown, aliases: string[]): UnknownRecord[] => {
  if (Array.isArray(value)) return value.filter(isRecord);
  if (isRecord(value)) {
    for (const alias of aliases) {
      const rows = value[alias];
      if (Array.isArray(rows)) return rows.filter(isRecord);
    }
    const data = value.data;
    if (Array.isArray(data)) return data.filter(isRecord);
  }
  return [];
};

const toStat = (value: unknown): AnalyticsStat => {
  if (isRecord(value)) {
    return {
      value: toNumber(value.value),
      previous: toNumber(value.previous),
      growthRate: toNumber(value.growth_rate ?? value.growthRate),
    };
  }
  return { value: toNumber(value), previous: 0, growthRate: 0 };
};

/** Picks the first alias that exists, matching the live `a || b` fallbacks. */
const pickStat = (overview: UnknownRecord, aliases: string[]): AnalyticsStat => {
  for (const alias of aliases) {
    if (overview[alias] !== undefined && overview[alias] !== null) return toStat(overview[alias]);
  }
  return toStat(0);
};

const toQueryParams = (query: AnalyticsQuery) => ({
  period: query.period,
  from: query.from,
  to: query.to,
});

export const googleAnalyticsService = {
  async getOverview(query: AnalyticsQuery): Promise<AnalyticsOverview> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.OVERVIEW, {
      params: toQueryParams(query),
    });
    const overview = isRecord(body) && isRecord(body.overview) ? body.overview : isRecord(body) ? body : {};
    return {
      visitors: pickStat(overview, ['visitors']),
      newVisitors: pickStat(overview, ['new_visitors', 'visitors_new']),
      sessions: pickStat(overview, ['sessions']),
      pageViews: pickStat(overview, ['page_views', 'views_page']),
      averageSessionDuration: pickStat(overview, [
        'average_session_duration',
        'duration_session_average',
      ]),
      bounceRate: pickStat(overview, ['bounce_rate', 'rate_bounce']),
      engagementRate: pickStat(overview, ['engagement_rate', 'rate_engagement']),
    };
  },

  async getVisitorsTrend(query: AnalyticsQuery): Promise<TrendPoint[]> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.VISITORS_TREND, {
      params: toQueryParams(query),
    });
    return pickRows(body, ['visitors_trend', 'data']).map((row) => ({
      date: pickText(row, ['date']),
      visitors: pickNumber(row, ['visitors']),
      newVisitors: pickNumber(row, ['new_visitors', 'visitors_new']),
      pageViews: pickNumber(row, ['page_views', 'views_page']),
    }));
  },

  async getUserTypes(query: AnalyticsQuery): Promise<UserTypeRow[]> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.USER_TYPES, {
      params: toQueryParams(query),
    });
    return pickRows(body, ['user_types', 'userTypes', 'data']).map((row) => ({
      type: pickText(row, ['type']),
      visitors: pickNumber(row, ['visitors']),
    }));
  },

  async getTopPages(query: AnalyticsQuery, limit = 10): Promise<TopPageRow[]> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.TOP_PAGES, {
      params: { ...toQueryParams(query), limit },
    });
    return pickRows(body, ['top_pages', 'topPages', 'data']).map((row) => ({
      path: pickText(row, ['path']),
      title: pickText(row, ['title']),
      pageViews: pickNumber(row, ['page_views', 'views_page']),
      visitors: pickNumber(row, ['visitors']),
    }));
  },

  async getTrafficSources(query: AnalyticsQuery): Promise<TrafficSourcesData> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.TRAFFIC_SOURCES, {
      params: toQueryParams(query),
    });
    const source = isRecord(body)
      ? isRecord(body.traffic_sources)
        ? body.traffic_sources
        : isRecord(body.trafficSources)
          ? body.trafficSources
          : body
      : {};
    return {
      channels: pickRows(source.channels, ['data']).map((row) => ({
        channel: pickText(row, ['channel']),
        visitors: pickNumber(row, ['visitors']),
        sessions: pickNumber(row, ['sessions']),
      })),
      sources: pickRows(source.sources, ['data']).map((row) => ({
        source: pickText(row, ['source']),
        visitors: pickNumber(row, ['visitors']),
        sessions: pickNumber(row, ['sessions']),
      })),
    };
  },

  async getCountries(query: AnalyticsQuery, limit = 10): Promise<CountryRow[]> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.COUNTRIES, {
      params: { ...toQueryParams(query), limit },
    });
    return pickRows(body, ['countries', 'data']).map((row) => ({
      country: pickText(row, ['country']),
      countryCode: pickText(row, ['country_code', 'countryCode']),
      visitors: pickNumber(row, ['visitors']),
      sessions: pickNumber(row, ['sessions']),
    }));
  },

  async getDevices(query: AnalyticsQuery, limit = 10): Promise<DevicesData> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.DEVICES, {
      params: { ...toQueryParams(query), limit },
    });
    const devices = isRecord(body) && isRecord(body.devices) ? body.devices : isRecord(body) ? body : {};
    const categories = pickRows(devices.categories ?? devices.category, ['data']).map(
      (row): DeviceCategoryRow => ({
        category: pickText(row, ['category']),
        visitors: pickNumber(row, ['visitors']),
      })
    );
    const browsers = pickRows(devices.browsers ?? devices.browser, ['data']).map(
      (row): BrowserRow => ({
        browser: pickText(row, ['browser']),
        visitors: pickNumber(row, ['visitors']),
        sessions: pickNumber(row, ['sessions']),
      })
    );
    const operatingSystems = pickRows(
      devices.operating_systems ?? devices.operating_system,
      ['data']
    ).map(
      (row): OsRow => ({
        operatingSystem: pickText(row, ['operating_system', 'operatingSystem']),
        visitors: pickNumber(row, ['visitors']),
        sessions: pickNumber(row, ['sessions']),
      })
    );
    return { categories, browsers, operatingSystems };
  },

  async getRealtime(limit = 10): Promise<RealtimeAnalytics> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.REALTIME, {
      params: { limit },
    });
    const realtime = isRecord(body) && isRecord(body.realtime) ? body.realtime : body;
    const record = isRecord(realtime) ? realtime : {};
    return {
      activeVisitors: toNumber(record.active_visitors ?? record.activeVisitors),
      pages: pickRows(record.pages, ['data']).map((row) => ({
        page: pickText(row, ['page']),
        visitors: pickNumber(row, ['visitors']),
      })),
    };
  },

  async getSettings(): Promise<AnalyticsSettings> {
    const body = await apiGet<unknown>(API_ENDPOINTS.GOOGLE_ANALYTICS.SETTINGS);
    const setting = isRecord(body)
      ? isRecord(body.google_analytics_setting)
        ? body.google_analytics_setting
        : isRecord(body.settings)
          ? body.settings
          : body
      : {};
    const credentials = isRecord(setting)
      ? setting.credentials_base64 ?? setting.credentialsBase64
      : undefined;
    const isConfigured =
      (typeof credentials === 'string' && credentials.trim() !== '') || setting.is_configured === true;
    return { isConfigured };
  },

  /** Only the newly submitted credentials are sent; stored values are never echoed back. */
  async updateSettings(credentialsBase64: string): Promise<void> {
    await apiPut(API_ENDPOINTS.GOOGLE_ANALYTICS.SETTINGS, {
      credentials_base64: credentialsBase64,
    });
  },
};
