import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { generalService } from '../services/generalService';
import { WebsiteGeneralData, CreateMetaItemDto } from '../types/general.types';

export const generalKeys = {
  all: ['website-general'] as const,
};

export const useWebsiteGeneral = () => {
  return useQuery({
    queryKey: generalKeys.all,
    queryFn: () => generalService.getGeneralData(),
  });
};

export const useUpdatePackages = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WebsiteGeneralData['packages']) => generalService.updatePackages(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: generalKeys.all });
    },
  });
};

export const useUpdateGtm = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WebsiteGeneralData['googleTagManager']) => generalService.updateGtm(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: generalKeys.all });
    },
  });
};

export const useUpdateSnapPixel = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: WebsiteGeneralData['snapPixel']) => generalService.updateSnapPixel(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: generalKeys.all });
    },
  });
};

export const useAddMetaItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateMetaItemDto) => generalService.addMetaItem(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: generalKeys.all });
    },
  });
};

export const useDeleteMetaItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => generalService.deleteMetaItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: generalKeys.all });
    },
  });
};

