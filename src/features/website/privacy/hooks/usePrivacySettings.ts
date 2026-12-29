import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/components/feedback/Toast';
import { privacyService } from '../services/privacyService';
import { PrivacyData, TermsData } from '../types/privacy.types';

export const privacyKeys = {
  all: ['website-privacy'] as const,
};

export const usePrivacySettings = () => {
  return useQuery({
    queryKey: privacyKeys.all,
    queryFn: () => privacyService.getPrivacySettings(),
  });
};

export const useUpdatePrivacy = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (values: PrivacyData) => privacyService.updatePrivacy(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: privacyKeys.all });
      success('تم حفظ سياسة الخصوصية بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر حفظ سياسة الخصوصية');
    },
  });
};

export const useUpdateTerms = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (values: TermsData) => privacyService.updateTerms(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: privacyKeys.all });
      success('تم حفظ الشروط والأحكام بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر حفظ الشروط والأحكام');
    },
  });
};
