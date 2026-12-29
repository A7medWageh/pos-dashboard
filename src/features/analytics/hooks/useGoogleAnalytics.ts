import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { googleAnalyticsService } from '../services/googleAnalyticsService';
import { AnalyticsQuery } from '../types/googleAnalytics.types';

const GA_ROOT = ['google-analytics'] as const;

export const googleAnalyticsKeys = {
  all: GA_ROOT,
  overview: (query: AnalyticsQuery) => [...GA_ROOT, 'overview', query] as const,
  visitorsTrend: (query: AnalyticsQuery) => [...GA_ROOT, 'visitors-trend', query] as const,
  userTypes: (query: AnalyticsQuery) => [...GA_ROOT, 'user-types', query] as const,
  topPages: (query: AnalyticsQuery, limit: number) =>
    [...GA_ROOT, 'top-pages', query, limit] as const,
  trafficSources: (query: AnalyticsQuery) => [...GA_ROOT, 'traffic-sources', query] as const,
  countries: (query: AnalyticsQuery, limit: number) =>
    [...GA_ROOT, 'countries', query, limit] as const,
  devices: (query: AnalyticsQuery, limit: number) => [...GA_ROOT, 'devices', query, limit] as const,
  realtime: (limit: number) => [...GA_ROOT, 'realtime', limit] as const,
  settings: [...GA_ROOT, 'settings'] as const,
};

interface QueryOptions {
  enabled?: boolean;
}

const useAnalyticsQuery = <T>(
  queryKey: readonly unknown[],
  queryFn: () => Promise<T>,
  options: QueryOptions = {}
) =>
  useQuery({
    queryKey,
    queryFn,
    enabled: options.enabled ?? true,
    staleTime: 5 * 60 * 1000,
  });

export const useAnalyticsOverview = (query: AnalyticsQuery, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.overview(query),
    () => googleAnalyticsService.getOverview(query),
    options
  );

export const useVisitorsTrend = (query: AnalyticsQuery, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.visitorsTrend(query),
    () => googleAnalyticsService.getVisitorsTrend(query),
    options
  );

export const useUserTypes = (query: AnalyticsQuery, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.userTypes(query),
    () => googleAnalyticsService.getUserTypes(query),
    options
  );

export const useTopPages = (query: AnalyticsQuery, limit = 10, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.topPages(query, limit),
    () => googleAnalyticsService.getTopPages(query, limit),
    options
  );

export const useTrafficSources = (query: AnalyticsQuery, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.trafficSources(query),
    () => googleAnalyticsService.getTrafficSources(query),
    options
  );

export const useAnalyticsCountries = (query: AnalyticsQuery, limit = 10, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.countries(query, limit),
    () => googleAnalyticsService.getCountries(query, limit),
    options
  );

export const useAnalyticsDevices = (query: AnalyticsQuery, limit = 10, options?: QueryOptions) =>
  useAnalyticsQuery(
    googleAnalyticsKeys.devices(query, limit),
    () => googleAnalyticsService.getDevices(query, limit),
    options
  );

export const useRealtimeAnalytics = (
  limit = 10,
  options: { enabled?: boolean; refetchInterval?: number | false } = {}
) =>
  useQuery({
    queryKey: googleAnalyticsKeys.realtime(limit),
    queryFn: () => googleAnalyticsService.getRealtime(limit),
    enabled: options.enabled ?? true,
    refetchInterval: options.refetchInterval ?? 60 * 1000,
    staleTime: 30 * 1000,
    retry: false,
  });

export const useAnalyticsSettings = () =>
  useQuery({
    queryKey: googleAnalyticsKeys.settings,
    queryFn: () => googleAnalyticsService.getSettings(),
    staleTime: 10 * 60 * 1000,
  });

export const useSaveAnalyticsSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (credentialsBase64: string) =>
      googleAnalyticsService.updateSettings(credentialsBase64),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: googleAnalyticsKeys.all });
    },
  });
};
