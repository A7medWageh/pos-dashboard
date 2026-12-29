import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { MdiIcon } from '@/components/ui/MdiIcon';
import { useToast } from '@/components/feedback/Toast';
import { useI18n } from '@/i18n/useI18n';
import { apiPost } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import {
  NotificationsResult,
  ShellNotification,
  ShellUnreadCount,
  useNotifications,
  useUnreadCount,
} from './shellQueries';

const priorityBar = (priority: string) =>
  priority === 'urgent'
    ? 'var(--ds-destructive)'
    : priority === 'important'
      ? 'var(--ds-warning)'
      : 'var(--ds-primary)';

const prioritySoft = (priority: string) =>
  priority === 'urgent'
    ? 'var(--ds-destructive-soft)'
    : priority === 'important'
      ? 'var(--ds-warning-soft)'
      : 'var(--ds-primary-soft)';

const formatTime = (value: string) => {
  if (!value) return '';
  try {
    return value.replace('T', ' ').slice(0, 16);
  } catch {
    return value;
  }
};

export const notificationPath = (notification: ShellNotification): string | null => {
  const data = notification.data ?? {};
  const tenantId = typeof data.tenant_id === 'string' || typeof data.tenant_id === 'number' ? data.tenant_id : '';
  const companyName = typeof data.company_name === 'string' ? data.company_name : '';
  const code = typeof data.code === 'string' ? data.code : '';
  const route = (path: string) =>
    tenantId || companyName ? `${path}?search=${encodeURIComponent(String(companyName || tenantId))}` : path;

  switch (notification.type) {
    case 'payment_failed':
    case 'purchase_succeeded':
    case 'tenant_creation_failed':
    case 'company_registered':
    case 'subscription_canceled':
      return route('/companies');
    case 'support_ticket_created':
      return '/website/contact';
    case 'subscriptions_expiring':
      return '/companies?tab=about_to_expire';
    case 'subscriptions_expired':
      return '/companies?tab=previous_clients';
    case 'payments_pending':
      return '/companies?tab=pending';
    case 'coupon_used':
    case 'coupon_limit_reached':
    case 'coupons_expiring':
      return '/coupons';
    case 'newsletter_subscribed':
      return '/website/newsletter';
    default:
      if (tenantId || companyName) return route('/companies');
      if (code) return '/coupons';
      return null;
  }
};

export const NotificationsMenu: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { tk, t } = useI18n();
  const { success } = useToast();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'all' | 'unread'>('all');
  const anchorRef = useRef<HTMLDivElement>(null);
  const previousLatest = useRef<number | null>(null);

  const { data: counts } = useUnreadCount();
  const unreadCount = Number(counts?.unread_count || 0);
  const urgentCount = Number(counts?.urgent_unread_count || 0);

  const { data: result, isLoading, isFetching, refetch } = useNotifications(tab === 'unread', open);
  const items = result?.items ?? [];

  useEffect(() => {
    if (!counts) return;
    const latest = counts.latest_id ?? null;
    if (previousLatest.current !== null && latest && latest > previousLatest.current) {
      success(
        counts.urgent_unread_count > 0
          ? t('لديك إشعار عاجل جديد')
          : t('لديك إشعار جديد')
      );
      if (open) refetch();
    }
    previousLatest.current = latest;
  }, [counts, open, refetch, success, t]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!anchorRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const patchCounts = (patch: (previous: ShellUnreadCount) => ShellUnreadCount) => {
    queryClient.setQueryData<ShellUnreadCount>(['shell', 'unread-count'], (previous) =>
      previous ? patch(previous) : previous
    );
  };

  const markRead = async (notification: ShellNotification) => {
    if (notification.is_read) return;
    patchCounts((previous) => ({
      ...previous,
      unread_count: Math.max(0, previous.unread_count - 1),
      urgent_unread_count:
        notification.priority === 'urgent'
          ? Math.max(0, previous.urgent_unread_count - 1)
          : previous.urgent_unread_count,
    }));
    queryClient.setQueryData<NotificationsResult>(
      ['shell', 'notifications', tab === 'unread' ? 'unread' : 'all'],
      (previous) =>
        previous
          ? { ...previous, items: previous.items.map((n) => (n.id === notification.id ? { ...n, is_read: true } : n)) }
          : previous
    );
    try {
      await apiPost(API_ENDPOINTS.NOTIFICATIONS.READ(notification.id));
    } catch {
      queryClient.invalidateQueries({ queryKey: ['shell', 'unread-count'] });
      queryClient.invalidateQueries({ queryKey: ['shell', 'notifications'] });
    }
  };

  const onItemClick = async (notification: ShellNotification) => {
    await markRead(notification);
    setOpen(false);
    const path = notificationPath(notification);
    if (path) navigate(path);
  };

  const onMarkAll = async () => {
    patchCounts((previous) => ({ ...previous, unread_count: 0, urgent_unread_count: 0 }));
    queryClient.setQueryData<NotificationsResult>(
      ['shell', 'notifications', tab === 'unread' ? 'unread' : 'all'],
      (previous) =>
        previous ? { ...previous, items: previous.items.map((n) => ({ ...n, is_read: true })) } : previous
    );
    try {
      await apiPost(API_ENDPOINTS.NOTIFICATIONS.READ_ALL);
      success(t('تم تعليم جميع الإشعارات كمقروءة'));
    } catch {
      queryClient.invalidateQueries({ queryKey: ['shell', 'unread-count'] });
      queryClient.invalidateQueries({ queryKey: ['shell', 'notifications'] });
    }
  };

  const changeTab = (next: 'all' | 'unread') => {
    setTab(next);
  };

  const refresh = () => {
    refetch();
    queryClient.invalidateQueries({ queryKey: ['shell', 'unread-count'] });
  };

  return (
    <div className="navbar-menu-anchor" ref={anchorRef}>
      <button
        id="notification-btn"
        type="button"
        className={`navbar-notification-btn navbar-icon-pill${urgentCount > 0 ? ' has-urgent' : ''}`}
        aria-label={unreadCount > 0 ? `${tk('notifications')} (${unreadCount})` : tk('notifications')}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="bell-icon-wrapper">
          <MdiIcon
            icon="bell"
            size={20}
            className={`bell-icon${urgentCount > 0 ? ' bell-urgent' : ''}`}
          />
          {unreadCount > 0 && (
            <span className={`notification-badge${urgentCount > 0 ? ' badge-urgent' : ''}`}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </span>
      </button>

      {open && (
        <div className="shell-popover notifications-menu-overlay" role="menu">
          <div className="notifications-card">
            <div className="notifications-header">
              <div className="d-flex align-center gap-2">
                <span className="notifications-header__title">{tk('notifications')}</span>
                {unreadCount > 0 && (
                  <span className={`unread-pill${urgentCount > 0 ? ' unread-pill--urgent' : ''}`}>
                    {unreadCount}
                  </span>
                )}
              </div>
              {items.some((notification) => !notification.is_read) && (
                <button type="button" className="mark-all-btn" onClick={onMarkAll}>
                  <MdiIcon icon="check-all" size={15} />
                  <span>{tk('mark_all_read')}</span>
                </button>
              )}
            </div>

            <div className="notifications-tabs">
              <button
                type="button"
                className={`notif-tab-btn${tab === 'all' ? ' is-active' : ''}`}
                onClick={() => changeTab('all')}
              >
                {tk('all')}
              </button>
              <button
                type="button"
                className={`notif-tab-btn${tab === 'unread' ? ' is-active' : ''}`}
                onClick={() => changeTab('unread')}
              >
                {tk('unread')}
                {unreadCount > 0 && <span className="notif-tab-badge">{unreadCount}</span>}
              </button>
            </div>

            <hr className="notifications-divider" />

            <div className="notifications-scroll">
              {isLoading ? (
                <div className="notifications-loading">
                  <span className="shell-spinner" />
                </div>
              ) : items.length ? (
                <div className="notifications-list">
                  {items.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item${!notification.is_read ? ' is-unread' : ''}${
                        notification.priority === 'urgent' ? ' is-urgent' : ''
                      }`}
                      onClick={() => onItemClick(notification)}
                    >
                      <div
                        className="priority-bar"
                        style={{ backgroundColor: priorityBar(notification.priority) }}
                      />
                      <div className="notification-body">
                        <div className="d-flex align-center justify-space-between gap-1 mb-1">
                          <span className="notification-title">{notification.title}</span>
                          <span
                            className="priority-tag"
                            style={{
                              backgroundColor: prioritySoft(notification.priority),
                              color: priorityBar(notification.priority),
                            }}
                          >
                            {notification.priority_label || notification.priority}
                          </span>
                        </div>
                        <p className="notification-text">{notification.body}</p>
                        <div className="d-flex align-center justify-space-between mt-1">
                          <span className="notification-time" dir="ltr">
                            {formatTime(notification.created_at)}
                          </span>
                          {!notification.is_read && <span className="unread-dot" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="notifications-empty">
                  <span className="notifications-empty-text">{tk('notifications_empty')}</span>
                </div>
              )}
            </div>

            <hr className="notifications-divider" />

            <div className="notifications-footer">
              <button type="button" className="footer-refresh-btn" onClick={refresh} disabled={isFetching}>
                <MdiIcon icon="refresh" size={14} />
                <span>{tk('update')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
