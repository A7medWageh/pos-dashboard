import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websiteDeviceService } from '../services/websiteDeviceService';
import { WebsiteDeviceFormValues } from '../types/websiteDevice.types';

export const websiteDeviceKeys = {
  all: ['website-devices'] as const,
  list: (search: string, page: number, perPage: number) =>
    ['website-devices', 'list', { search, page, perPage }] as const,
};

export const useWebsiteDevices = (search: string, page: number, perPage: number) =>
  useQuery({
    queryKey: websiteDeviceKeys.list(search, page, perPage),
    queryFn: () => websiteDeviceService.getDevices({ search, page, perPage }),
  });

export const useSaveWebsiteDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      slug,
      id,
      values,
      image,
    }: {
      slug?: string;
      id?: number | string;
      values: WebsiteDeviceFormValues;
      image?: File | null;
    }) =>
      slug
        ? websiteDeviceService.updateDevice(slug, values, image, id)
        : websiteDeviceService.createDevice(values, image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteDeviceKeys.all });
    },
  });
};

export const useDeleteWebsiteDevice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => websiteDeviceService.deleteDevice(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteDeviceKeys.all });
    },
  });
};
