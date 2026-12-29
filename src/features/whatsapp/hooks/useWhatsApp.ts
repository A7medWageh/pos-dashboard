import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { whatsappService } from '../services/whatsappService';

export const whatsappKeys = {
  all: ['whatsapp'] as const,
  session: () => [...whatsappKeys.all, 'session'] as const,
};

/**
 * Live polls `GET /whats-app/account/status` every 10 seconds and keeps polling
 * in background tabs, so the query mirrors that.
 */
export const useWhatsAppSession = () => {
  return useQuery({
    queryKey: whatsappKeys.session(),
    queryFn: () => whatsappService.getSession(),
    refetchInterval: 10_000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: false,
  });
};

export const useWhatsAppLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => whatsappService.logout(),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: whatsappKeys.session() });
    },
  });
};
