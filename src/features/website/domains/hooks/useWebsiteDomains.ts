import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websiteDomainService } from '../services/websiteDomainService';
import {
  AreaOfWorkFiles,
  AreaOfWorkFormValues,
} from '../types/websiteDomain.types';

export const websiteDomainKeys = {
  all: ['website-areas-of-work'] as const,
  list: (search: string, page: number, perPage: number) =>
    ['website-areas-of-work', 'list', { search, page, perPage }] as const,
};

export const useAreasOfWork = (search: string, page: number, perPage: number) =>
  useQuery({
    queryKey: websiteDomainKeys.list(search, page, perPage),
    queryFn: () => websiteDomainService.getAreas({ search, page, perPage }),
  });

export const useSaveAreaOfWork = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      slug,
      values,
      files,
    }: {
      slug?: string;
      values: AreaOfWorkFormValues;
      files?: AreaOfWorkFiles;
    }) =>
      slug
        ? websiteDomainService.updateArea(slug, values, files)
        : websiteDomainService.createArea(values, files),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteDomainKeys.all });
    },
  });
};

export const useDeleteAreaOfWork = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => websiteDomainService.deleteArea(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteDomainKeys.all });
    },
  });
};
