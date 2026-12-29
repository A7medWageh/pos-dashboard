import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/i18n/useI18n';
import {
  useAnalyticsCountries,
  useAnalyticsDevices,
  useAnalyticsOverview,
  useAnalyticsSettings,
  useRealtimeAnalytics,
  useTopPages,
  useTrafficSources,
  useUserTypes,
  useVisitorsTrend,
} from '../hooks/useGoogleAnalytics';
import { AnalyticsHeader } from '../components/AnalyticsHeader';
import { AnalyticsOverviewWidget } from '../components/AnalyticsOverviewWidget';
import { AnalyticsVisitorsTrendWidget } from '../components/AnalyticsVisitorsTrendWidget';
import { AnalyticsUserTypesWidget } from '../components/AnalyticsUserTypesWidget';
import { AnalyticsTrafficSourcesWidget } from '../components/AnalyticsTrafficSourcesWidget';
import { AnalyticsTopPagesWidget } from '../components/AnalyticsTopPagesWidget';
import { AnalyticsCountriesWidget } from '../components/AnalyticsCountriesWidget';
import { AnalyticsDevicesWidget } from '../components/AnalyticsDevicesWidget';
import { AnalyticsSettingsDialog } from '../components/AnalyticsSettingsDialog';
import { MdiIcon } from '../components/MdiIcon';
import { AnalyticsQuery } from '../types/googleAnalytics.types';

const errorMessage = (error: unknown): string | null =>
  error instanceof Error && error.message ? error.message : null;

export const GoogleAnalyticsPage: React.FC = () => {
  const { tk } = useI18n();
  const [query, setQuery] = useState<AnalyticsQuery>({ period: '30d' });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [realtimeFailures, setRealtimeFailures] = useState(0);

  const settingsQuery = useAnalyticsSettings();
  const isConfigured = settingsQuery.data?.isConfigured;

  const enabled = isConfigured === true;

  const realtimeQuery = useRealtimeAnalytics(10, {
    enabled: isConfigured !== false,
    refetchInterval: realtimeFailures >= 3 ? false : 60 * 1000,
  });

  useEffect(() => {
    if (realtimeQuery.isError) setRealtimeFailures((count) => count + 1);
    else if (realtimeQuery.isSuccess) setRealtimeFailures(0);
  }, [realtimeQuery.isError, realtimeQuery.isSuccess, realtimeQuery.dataUpdatedAt]);

  const overviewQuery = useAnalyticsOverview(query, { enabled });
  const trendQuery = useVisitorsTrend(query, { enabled });
  const userTypesQuery = useUserTypes(query, { enabled });
  const trafficQuery = useTrafficSources(query, { enabled });
  const topPagesQuery = useTopPages(query, 10, { enabled });
  const countriesQuery = useAnalyticsCountries(query, 10, { enabled });
  const devicesQuery = useAnalyticsDevices(query, 10, { enabled });

  const retryRealtime = () => {
    setRealtimeFailures(0);
    void realtimeQuery.refetch();
  };

  return (
    <section className="ga-page p-2">
      <AnalyticsHeader
        query={query}
        onChange={setQuery}
        isConfigured={isConfigured}
        onOpenSettings={() => setSettingsOpen(true)}
        realtime={{
          activeVisitors: realtimeQuery.data?.activeVisitors ?? null,
          isLoading: realtimeQuery.isLoading,
          isUnavailable: realtimeFailures >= 3,
          onRetry: retryRealtime,
        }}
      />

      {isConfigured === false && (
        <Card
          padding="none"
          className="mb-6"
          style={{
            backgroundColor: 'var(--ga-primary-soft)',
            borderColor: 'color-mix(in srgb, var(--ga-primary) 25%, transparent)',
            boxShadow: 'none',
          }}
        >
          <div className="p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="w-[42px] h-[42px] rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'color-mix(in srgb, var(--ga-primary) 12%, transparent)', color: 'var(--ga-primary)' }}
              >
                <MdiIcon name="shield-key-outline" size={22} />
              </span>
              <div>
                <h4 className="text-[16px] leading-6 font-bold text-[color:var(--ga-fg)] m-0">
                  {tk('ga_settings_empty_title')}
                </h4>
                <p className="text-[12px] leading-[1.375] text-[color:var(--ga-muted)] mt-1 mb-0">
                  {tk('ga_settings_empty_desc')}
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setSettingsOpen(true)}
              leftIcon={<MdiIcon name="cog-outline" size={18} />}
              className="font-bold px-4 rounded-lg"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--ga-primary) 12%, transparent)',
                color: 'var(--ga-primary)',
              }}
            >
              {tk('ga_settings_empty_cta')}
            </Button>
          </div>
        </Card>
      )}

      {isConfigured === true && (
        <div key={refreshKey}>
          <AnalyticsOverviewWidget
            overview={overviewQuery.data}
            isLoading={overviewQuery.isLoading}
            error={errorMessage(overviewQuery.error)}
            onRetry={() => void overviewQuery.refetch()}
          />

          <div className="grid grid-cols-12 gap-x-5 items-stretch">
            <div className="col-span-12 lg:col-span-8">
              <AnalyticsVisitorsTrendWidget
                points={trendQuery.data ?? []}
                isLoading={trendQuery.isLoading}
                error={errorMessage(trendQuery.error)}
                onRetry={() => void trendQuery.refetch()}
              />
            </div>
            <div className="col-span-12 lg:col-span-4">
              <AnalyticsUserTypesWidget
                rows={userTypesQuery.data ?? []}
                isLoading={userTypesQuery.isLoading}
                error={errorMessage(userTypesQuery.error)}
                onRetry={() => void userTypesQuery.refetch()}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-x-5 items-stretch">
            <div className="col-span-12 lg:col-span-6">
              <AnalyticsTrafficSourcesWidget
                data={trafficQuery.data}
                isLoading={trafficQuery.isLoading}
                error={errorMessage(trafficQuery.error)}
                onRetry={() => void trafficQuery.refetch()}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <AnalyticsTopPagesWidget
                rows={topPagesQuery.data ?? []}
                isLoading={topPagesQuery.isLoading}
                error={errorMessage(topPagesQuery.error)}
                onRetry={() => void topPagesQuery.refetch()}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-x-5 items-stretch">
            <div className="col-span-12 lg:col-span-6">
              <AnalyticsCountriesWidget
                rows={countriesQuery.data ?? []}
                isLoading={countriesQuery.isLoading}
                error={errorMessage(countriesQuery.error)}
                onRetry={() => void countriesQuery.refetch()}
              />
            </div>
            <div className="col-span-12 lg:col-span-6">
              <AnalyticsDevicesWidget
                data={devicesQuery.data}
                isLoading={devicesQuery.isLoading}
                error={errorMessage(devicesQuery.error)}
                onRetry={() => void devicesQuery.refetch()}
              />
            </div>
          </div>
        </div>
      )}

      <AnalyticsSettingsDialog
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSaved={() => setRefreshKey((key) => key + 1)}
      />
    </section>
  );
};
