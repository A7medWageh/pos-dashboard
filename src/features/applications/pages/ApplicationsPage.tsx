import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { applicationService } from '../services/applicationService';
import {
  AddonItem,
  ApplicationItem,
  ApplicationPackage,
} from '../types/application.types';
import {
  useAddons,
  useApplications,
  useDeletePackage,
  useTogglePackage,
} from '../hooks/useApplications';
import { TableToolbar } from '../components/TableToolbar';
import { TablePagination } from '../components/TablePagination';
import { SkeletonDataTable } from '../components/SkeletonDataTable';
import { ApplicationsTable } from '../components/ApplicationsTable';
import { AddonsTable } from '../components/AddonsTable';
import { ApplicationDialog } from '../components/ApplicationDialog';
import { PackageDialog } from '../components/PackageDialog';
import { DeletePackageDialog } from '../components/DeletePackageDialog';
import { AddonEditDialog } from '../components/AddonEditDialog';
import { AddonViewDialog } from '../components/AddonViewDialog';
import { SubscribersDialog } from '../components/SubscribersDialog';
import '../applications.css';

type TabKey = 'apps' | 'addons';

interface SubscribersTarget {
  type: 'application' | 'addon';
  id: string;
  title: string;
}

export const ApplicationsPage: React.FC = () => {
  const { lang } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab: TabKey = searchParams.get('tab') === 'addons' ? 'addons' : 'apps';

  /* ── Apps tab state ─────────────────────────────────────────────── */
  const [appsActivated, setAppsActivated] = useState(tab === 'apps');
  const [appsSearch, setAppsSearch] = useState('');
  const [appsAppliedSearch, setAppsAppliedSearch] = useState('');
  const [appsPage, setAppsPage] = useState(1);

  const appsQuery = useApplications(appsAppliedSearch, appsPage, appsActivated);
  const apps = appsQuery.data?.data ?? [];
  const appsTotal = appsQuery.data?.meta?.total ?? apps.length;
  const appsLastPage = appsQuery.data?.meta?.totalPages ?? 1;

  const submitAppsSearch = () => {
    if (appsPage !== 1) {
      setAppsPage(1);
      setAppsAppliedSearch(appsSearch);
    } else if (appsSearch === appsAppliedSearch) {
      appsQuery.refetch();
    } else {
      setAppsAppliedSearch(appsSearch);
    }
  };

  /* ── Addons tab state ───────────────────────────────────────────── */
  const [addonsActivated, setAddonsActivated] = useState(tab === 'addons');
  const [addonsSearch, setAddonsSearch] = useState('');
  const [addonsAppliedSearch, setAddonsAppliedSearch] = useState('');
  const [addonsPage, setAddonsPage] = useState(1);

  const addonsQuery = useAddons(addonsAppliedSearch, addonsPage, addonsActivated);
  const addons = addonsQuery.data?.data ?? [];
  const addonsTotal = addonsQuery.data?.meta?.total ?? addons.length;
  const addonsLastPage = addonsQuery.data?.meta?.totalPages ?? 1;

  const submitAddonsSearch = () => {
    if (addonsPage !== 1) {
      setAddonsPage(1);
      setAddonsAppliedSearch(addonsSearch);
    } else if (addonsSearch === addonsAppliedSearch) {
      addonsQuery.refetch();
    } else {
      setAddonsAppliedSearch(addonsSearch);
    }
  };

  useEffect(() => {
    if (tab === 'addons') setAddonsActivated(true);
    else setAppsActivated(true);
  }, [tab]);

  const switchTab = (next: TabKey) => {
    if (next === 'addons') setAddonsActivated(true);
    else setAppsActivated(true);
    const params = new URLSearchParams(searchParams);
    params.set('tab', next);
    setSearchParams(params, { replace: true });
  };

  /* ── Expanded packages row (one open at a time, 240ms close) ────── */
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedFeature, setExpandedFeature] = useState<ApplicationItem | null>(null);
  const [closingId, setClosingId] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    },
    []
  );

  // The live page refreshes the open overlay from the list response by id.
  useEffect(() => {
    setExpandedFeature((current) => {
      if (!current) return current;
      const fresh = apps.find((app) => app.id === current.id);
      return fresh ?? current;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appsQuery.data]);

  const closePackages = useCallback((id?: string) => {
    const target = id ?? expandedId;
    if (!target) return;
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    setClosingId(target);
    closeTimer.current = window.setTimeout(() => {
      setExpandedId((current) => (current === target ? null : current));
      setExpandedFeature((current) => (current?.id === target ? null : current));
      setClosingId(null);
      closeTimer.current = null;
    }, 240);
  }, [expandedId]);

  const togglePackages = (app: ApplicationItem) => {
    if (expandedId === app.id) {
      closePackages(app.id);
      return;
    }
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setClosingId(null);
    setExpandedId(app.id);
    setExpandedFeature(app);
  };

  /* ── Package actions inside the overlay ─────────────────────────── */
  const [packageDialogOpen, setPackageDialogOpen] = useState(false);
  const [packageIsEdit, setPackageIsEdit] = useState(false);
  const [packageData, setPackageData] = useState<ApplicationPackage | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ApplicationPackage | null>(null);

  const openAddPackage = () => {
    setPackageIsEdit(false);
    setPackageData(null);
    setPackageDialogOpen(true);
  };

  const openEditPackage = async (pkg: ApplicationPackage) => {
    setPackageIsEdit(true);
    setPackageData(pkg);
    setPackageDialogOpen(true);
    try {
      const full = await applicationService.getPackage(pkg.id);
      if (full) {
        setPackageData((current) => (current?.id === pkg.id ? full : current));
      }
    } catch (error) {
      console.error('Failed to fetch full package details', error);
    }
  };

  const deletePackage = useDeletePackage();
  const togglePackage = useTogglePackage();

  const confirmDeletePackage = () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    deletePackage.mutate(
      { packageId: target.id },
      {
        onSuccess: () => {
          setDeleteTarget(null);
          setExpandedFeature((current) =>
            current
              ? { ...current, packages: current.packages.filter((pkg) => pkg.id !== target.id) }
              : current
          );
        },
      }
    );
  };

  const handleTogglePackage = (pkg: ApplicationPackage) => {
    if (!expandedFeature) return;
    const featureId = expandedFeature.id;
    const optimistic = { ...pkg, isActive: !pkg.isActive };
    setExpandedFeature((current) =>
      current
        ? {
            ...current,
            packages: current.packages.map((item) => (item.id === pkg.id ? optimistic : item)),
          }
        : current
    );
    togglePackage.mutate(
      { featureId, pkg },
      {
        onError: () => {
          setExpandedFeature((current) =>
            current
              ? {
                  ...current,
                  packages: current.packages.map((item) => (item.id === pkg.id ? pkg : item)),
                }
              : current
          );
        },
      }
    );
  };

  /* ── Row dialogs ────────────────────────────────────────────────── */
  const [editApplication, setEditApplication] = useState<ApplicationItem | null>(null);
  const [editAddon, setEditAddon] = useState<AddonItem | null>(null);
  const [viewAddon, setViewAddon] = useState<AddonItem | null>(null);
  const [subscribersTarget, setSubscribersTarget] = useState<SubscribersTarget | null>(null);

  const localizedTitle = (item: ApplicationItem | AddonItem) => {
    const title = lang === 'en' ? item.titleEn || item.titleAr : item.titleAr || item.titleEn;
    return title || item.title || item.slug;
  };

  const appSkeletonHeaders = [
    { title: appT(lang, 'identifierCode') },
    { title: appT(lang, 'titleColumn') },
    { title: appT(lang, 'link') },
    { title: appT(lang, 'packages') },
    { title: appT(lang, 'subscribedCompaniesCount') },
    { title: appT(lang, 'actions') },
  ];

  const addonSkeletonHeaders = [
    { title: appT(lang, 'image') },
    { title: appT(lang, 'titleColumn') },
    { title: appT(lang, 'link') },
    { title: appT(lang, 'yearlyPrice') },
    { title: appT(lang, 'status') },
    { title: appT(lang, 'subscribedCompaniesCount') },
    { title: appT(lang, 'createdAt') },
    { title: appT(lang, 'actions') },
  ];

  return (
    <section className="admin-page applications-page">
      <PageHeader
        parent={appT(lang, 'home')}
        current={appT(lang, 'applications')}
        title={appT(lang, 'applications')}
        subtitle={appT(lang, 'applicationsSubtitle')}
      />

      <div className="admin-table-wrapper">
        <div className="admin-table-card">
          <div className="apps-tabs-bar">
            <div className="apps-tabs-track">
              <button
                type="button"
                className={`apps-tab-btn${tab === 'apps' ? ' is-active' : ''}`}
                onClick={() => switchTab('apps')}
              >
                <span className="apps-tab-btn__text">{appT(lang, 'applicationsList')}</span>
              </button>
              <button
                type="button"
                className={`apps-tab-btn${tab === 'addons' ? ' is-active' : ''}`}
                onClick={() => switchTab('addons')}
              >
                <span className="apps-tab-btn__text">{appT(lang, 'addons')}</span>
              </button>
            </div>
          </div>

          {tab === 'apps' ? (
            <>
              <TableToolbar
                value={appsSearch}
                onChange={setAppsSearch}
                onSearch={submitAppsSearch}
                totalCount={appsTotal}
                countLabel="appCount"
                searchPlaceholder="searchAppsPlaceholder"
              />
              {appsQuery.isFetching ? (
                <SkeletonDataTable headers={appSkeletonHeaders} rowCount={6} />
              ) : (
                <ApplicationsTable
                  rows={apps}
                  expandedFeature={expandedFeature}
                  closingId={closingId}
                  onEdit={setEditApplication}
                  onTogglePackages={togglePackages}
                  onClosePackages={() => closePackages()}
                  onSubscribers={(app) =>
                    setSubscribersTarget({
                      type: 'application',
                      id: app.id,
                      title: localizedTitle(app),
                    })
                  }
                  onAddPackage={openAddPackage}
                  onEditPackage={openEditPackage}
                  onDeletePackage={setDeleteTarget}
                  onTogglePackage={handleTogglePackage}
                />
              )}
              <TablePagination
                page={appsPage}
                itemsPerPage={10}
                totalItems={appsTotal}
                totalPages={appsLastPage}
                loading={appsQuery.isFetching}
                onChange={setAppsPage}
              />
            </>
          ) : (
            <>
              <TableToolbar
                value={addonsSearch}
                onChange={setAddonsSearch}
                onSearch={submitAddonsSearch}
                totalCount={addonsTotal}
                countLabel="addonCount"
                searchPlaceholder="searchAddonsPlaceholder"
              />
              {addonsQuery.isFetching ? (
                <SkeletonDataTable headers={addonSkeletonHeaders} rowCount={6} />
              ) : (
                <AddonsTable
                  rows={addons}
                  onView={setViewAddon}
                  onEdit={setEditAddon}
                  onSubscribers={(addon) =>
                    setSubscribersTarget({
                      type: 'addon',
                      id: addon.id,
                      title: localizedTitle(addon),
                    })
                  }
                />
              )}
              <TablePagination
                page={addonsPage}
                itemsPerPage={10}
                totalItems={addonsTotal}
                totalPages={addonsLastPage}
                loading={addonsQuery.isFetching}
                onChange={setAddonsPage}
              />
            </>
          )}
        </div>
      </div>

      <ApplicationDialog
        isOpen={Boolean(editApplication)}
        onClose={() => setEditApplication(null)}
        application={editApplication}
      />

      <PackageDialog
        isOpen={packageDialogOpen}
        onClose={() => setPackageDialogOpen(false)}
        isEdit={packageIsEdit}
        packageableId={expandedFeature?.id ?? null}
        packageData={packageData}
      />

      <DeletePackageDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        packageName={deleteTarget?.titleAr || deleteTarget?.titleEn || ''}
        loading={deletePackage.isPending}
        onConfirm={confirmDeletePackage}
      />

      <AddonEditDialog
        isOpen={Boolean(editAddon)}
        onClose={() => setEditAddon(null)}
        addon={editAddon}
      />

      <AddonViewDialog
        isOpen={Boolean(viewAddon)}
        onClose={() => setViewAddon(null)}
        addon={viewAddon}
      />

      <SubscribersDialog
        isOpen={Boolean(subscribersTarget)}
        onClose={() => setSubscribersTarget(null)}
        targetType={subscribersTarget?.type ?? 'application'}
        targetId={subscribersTarget?.id ?? null}
        targetTitle={subscribersTarget?.title ?? ''}
      />
    </section>
  );
};
