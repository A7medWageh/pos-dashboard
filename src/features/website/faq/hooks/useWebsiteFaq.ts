import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websiteFaqService } from '../services/websiteFaqService';
import { FaqFormValues } from '../types/websiteFaq.types';

export const websiteFaqKeys = {
  all: ['website-faq'] as const,
  list: (search: string, page: number, perPage: number) =>
    [...websiteFaqKeys.all, 'list', { search, page, perPage }] as const,
};

export const useFaqs = (search: string, page: number, perPage: number) =>
  useQuery({
    queryKey: websiteFaqKeys.list(search, page, perPage),
    queryFn: () => websiteFaqService.getFaqs({ search, page, perPage }),
  });

export const useSaveFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, values }: { id?: number | string; values: FaqFormValues }) =>
      id !== undefined
        ? websiteFaqService.updateFaq(id, values)
        : websiteFaqService.createFaq(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteFaqKeys.all });
    },
  });
};

export const useDeleteFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => websiteFaqService.deleteFaq(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteFaqKeys.all });
    },
  });
};
