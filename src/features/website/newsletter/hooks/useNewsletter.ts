import { useQuery } from '@tanstack/react-query';
import { newsletterService } from '../services/newsletterService';

export const newsletterKeys = {
  all: ['website-newsletter'] as const,
  list: (search: string, page: number) =>
    [...newsletterKeys.all, 'list', search, page] as const,
  detail: (id: string) => [...newsletterKeys.all, 'detail', id] as const,
};

export const useNewsletterSubscribers = (search: string, page: number) => {
  return useQuery({
    queryKey: newsletterKeys.list(search, page),
    queryFn: () => newsletterService.getSubscribers(search, page),
    retry: false,
    staleTime: 30_000,
  });
};

export const useNewsletterSubscriber = (id?: string) => {
  return useQuery({
    queryKey: newsletterKeys.detail(id ?? ''),
    queryFn: () => newsletterService.getSubscriber(id as string),
    enabled: Boolean(id),
    retry: false,
  });
};
