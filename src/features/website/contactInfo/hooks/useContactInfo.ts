import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/components/feedback/Toast';
import { contactInfoService } from '../services/contactInfoService';
import { ContactInfoData, SocialLinksData } from '../types/contactInfo.types';

export const contactInfoKeys = {
  all: ['website-contact-info'] as const,
};

export const useContactInfo = () => {
  return useQuery({
    queryKey: contactInfoKeys.all,
    queryFn: () => contactInfoService.getContactInfo(),
  });
};

export const useUpdateContactInfo = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (values: ContactInfoData) => contactInfoService.updateContacts(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactInfoKeys.all });
      success('تم حفظ بيانات التواصل بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر حفظ بيانات التواصل');
    },
  });
};

export const useUpdateSocialLinks = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (values: SocialLinksData) => contactInfoService.updateSocial(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactInfoKeys.all });
      success('تم حفظ روابط التواصل الاجتماعي بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر حفظ روابط التواصل الاجتماعي');
    },
  });
};
