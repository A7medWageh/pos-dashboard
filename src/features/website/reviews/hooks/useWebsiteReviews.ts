import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websiteReviewService } from '../services/websiteReviewService';
import { TestimonialFiles, TestimonialFormValues } from '../types/websiteReview.types';

export const websiteReviewKeys = {
  all: ['website-reviews'] as const,
  list: (search: string, page: number, perPage: number) =>
    [...websiteReviewKeys.all, 'list', { search, page, perPage }] as const,
};

export const useTestimonials = (search: string, page: number, perPage: number) =>
  useQuery({
    queryKey: websiteReviewKeys.list(search, page, perPage),
    queryFn: () => websiteReviewService.getTestimonials({ search, page, perPage }),
  });

export const useWebsiteReviews = (
  page: number,
  perPage: number,
  search = ''
) => useTestimonials(search, page, perPage);

export const useSaveTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
      files,
    }: {
      id?: number | string;
      values: TestimonialFormValues;
      files?: TestimonialFiles;
    }) =>
      id !== undefined
        ? websiteReviewService.updateTestimonial(id, values, files)
        : websiteReviewService.createTestimonial(values, files),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteReviewKeys.all });
    },
  });
};

export const useDeleteTestimonial = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => websiteReviewService.deleteTestimonial(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteReviewKeys.all });
    },
  });
};

export const useCreateWebsiteReview = useSaveTestimonial;
export const useUpdateWebsiteReview = useSaveTestimonial;
export const useDeleteWebsiteReview = useDeleteTestimonial;
