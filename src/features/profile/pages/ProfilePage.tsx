import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { Skeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { useProfile } from '../hooks/useProfile';
import { ProfileSidebarCard } from '../components/ProfileSidebarCard';
import { ProfileInfoTab } from '../components/ProfileInfoTab';
import { ProfileSecurityTab } from '../components/ProfileSecurityTab';
import { ProfileNotificationsTab } from '../components/ProfileNotificationsTab';
import { ProfilePreferencesTab } from '../components/ProfilePreferencesTab';

type ProfileTab = 'profile' | 'security' | 'notifications' | 'preferences';

const PROFILE_TABS: ProfileTab[] = ['profile', 'security', 'notifications', 'preferences'];

export const ProfilePage: React.FC = () => {
  const { t, tk } = useI18n();
  const [params, setParams] = useSearchParams();
  const requested = params.get('tab');
  const activeTab: ProfileTab = PROFILE_TABS.includes(requested as ProfileTab)
    ? (requested as ProfileTab)
    : 'profile';
  const setActiveTab = (id: ProfileTab) => setParams({ tab: id }, { replace: true });
  const { data: profile, isLoading, error, refetch } = useProfile();

  const tabs: { id: ProfileTab; label: string }[] = [
    { id: 'profile', label: tk('profile') },
    { id: 'security', label: tk('security') },
    { id: 'notifications', label: tk('notifications') },
    { id: 'preferences', label: tk('preferences') },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header & Breadcrumbs */}
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
          <span>{t('الرئيسية')}</span>
          <span>›</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">
            {tk('account_settings')}
          </span>
        </nav>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {tk('account_settings')}
        </h1>
      </div>

      {/* Tabs Navigation Pills */}
      <div className="flex items-center gap-2 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-[#1b55c6] text-white shadow-xs'
                : 'bg-white dark:bg-dark-card border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Rendering */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <Skeleton className="h-64 rounded-2xl" />
          </div>
          <div className="lg:col-span-8">
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        </div>
      ) : error || !profile ? (
        <div className="p-8">
          <ErrorState
            title={t('خطأ في تحميل بيانات الملف الشخصي')}
            message={t('تعذر استرداد بيانات الملف الشخصي، يرجى المحاولة مرة أخرى.')}
            onRetry={() => refetch()}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Persistent Overview Card */}
          <div className="lg:col-span-4">
            <ProfileSidebarCard profile={profile} />
          </div>

          {/* Right Column: Tab View */}
          <div className="lg:col-span-8">
            {activeTab === 'profile' && <ProfileInfoTab profile={profile} />}
            {activeTab === 'security' && <ProfileSecurityTab />}
            {activeTab === 'notifications' && <ProfileNotificationsTab />}
            {activeTab === 'preferences' && <ProfilePreferencesTab />}
          </div>
        </div>
      )}
    </div>
  );
};
