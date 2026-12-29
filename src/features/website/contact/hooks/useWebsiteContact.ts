import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { websiteContactService } from '../services/websiteContactService';

export const websiteContactKeys = {
  all: ['website-contact-messages'] as const,
  list: (page: number, search?: string) =>
    [...websiteContactKeys.all, 'list', { page, search: search ?? '' }] as const,
};

export const useWebsiteContactMessages = (page = 1, search?: string) => {
  return useQuery({
    queryKey: websiteContactKeys.list(page, search),
    queryFn: () => websiteContactService.getMessages(page, search),
  });
};

export const useDeleteWebsiteContactMessage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => websiteContactService.deleteMessage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteContactKeys.all });
    },
  });
};
