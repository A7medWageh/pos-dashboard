import { useQuery } from '@tanstack/react-query';
import { featureService } from '../services/featureService';

export const featureKeys = {
  all: ['website-features'] as const,
  list: (search: string, page: number, perPage: number) =>
    [...featureKeys.all, 'list', { search, page, perPage }] as const,
};

export const useWebsiteFeatures = (search: string, page: number, perPage: number) => {
  return useQuery({
    queryKey: featureKeys.list(search, page, perPage),
    queryFn: () => featureService.getFeatures({ search, page, perPage }),
  });
};
