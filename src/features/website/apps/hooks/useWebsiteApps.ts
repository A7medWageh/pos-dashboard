import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websiteAppService } from '../services/websiteAppService';
import { AppOption, WebsiteAppFormValues } from '../types/websiteApp.types';

export const websiteAppKeys = {
  all: ['website-apps'] as const,
  list: (search: string, page: number, perPage: number) =>
    ['website-apps', 'list', { search, page, perPage }] as const,
  options: ['website-apps', 'options'] as const,
};

export const useWebsiteApps = (search: string, page: number, perPage: number) =>
  useQuery({
    queryKey: websiteAppKeys.list(search, page, perPage),
    queryFn: () => websiteAppService.getApps({ search, page, perPage }),
  });

export const useWebsiteAppOptions = (enabled = true) =>
  useQuery({
    queryKey: websiteAppKeys.options,
    queryFn: async (): Promise<{ slugs: AppOption[]; plans: AppOption[] }> => {
      const [slugs, plans] = await Promise.all([
        websiteAppService.getSlugs(),
        websiteAppService.getPlans(),
      ]);
      return { slugs, plans };
    },
    staleTime: 5 * 60 * 1000,
    enabled,
  });

export const useSaveWebsiteApp = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      slug,
      values,
      image,
    }: {
      slug?: string;
      values: WebsiteAppFormValues;
      image?: File | null;
    }) =>
      slug
        ? websiteAppService.updateApp(slug, values, image)
        : websiteAppService.createApp(values, image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteAppKeys.all });
    },
  });
};

export const useDeleteWebsiteApp = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => websiteAppService.deleteApp(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteAppKeys.all });
    },
  });
};
