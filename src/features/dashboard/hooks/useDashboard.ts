import { useQuery } from '@tanstack/react-query';
import { dashboardService, DashboardRange } from '../services/dashboardService';

const STALE = 60 * 1000;

export function useDashboardKpis(range: DashboardRange = {}) {
  return useQuery({
    queryKey: ['dashboard', 'kpis', range],
    queryFn: () => dashboardService.getKpis(range),
    staleTime: STALE,
  });
}

export function useSalesAnalytics(range: DashboardRange = {}) {
  return useQuery({
    queryKey: ['dashboard', 'sales-analytics', range],
    queryFn: () => dashboardService.getSalesAnalytics(range),
    staleTime: STALE,
  });
}

export function useSubscriptionStats(range: DashboardRange = {}) {
  return useQuery({
    queryKey: ['dashboard', 'subscription-stats', range],
    queryFn: () => dashboardService.getSubscriptionStats(range),
    staleTime: STALE,
  });
}

export function useRecentSubscriptions(range: DashboardRange = {}) {
  return useQuery({
    queryKey: ['dashboard', 'recent-subscriptions', range],
    queryFn: () => dashboardService.getRecentSubscriptions(range),
    staleTime: STALE,
  });
}

export function useInactiveCustomers(range: DashboardRange = {}) {
  return useQuery({
    queryKey: ['dashboard', 'inactive-customers', range],
    queryFn: () => dashboardService.getInactiveCustomers(range),
    staleTime: STALE,
  });
}

export function useSupportTickets(range: DashboardRange = {}) {
  return useQuery({
    queryKey: ['dashboard', 'support-tickets', range],
    queryFn: () => dashboardService.getSupportTickets(range),
    staleTime: STALE,
  });
}

export function useAttentionCounts() {
  return useQuery({
    queryKey: ['dashboard', 'attention-counts'],
    queryFn: () => dashboardService.getAttentionCounts(),
    staleTime: STALE,
  });
}
