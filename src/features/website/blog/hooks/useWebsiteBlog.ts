import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websiteBlogService } from '../services/websiteBlogService';
import {
  BlogCategoryFormValues,
  BlogFiles,
  BlogFormValues,
} from '../types/websiteBlog.types';

export const websiteBlogKeys = {
  all: ['website-blog'] as const,
  list: (search: string, page: number, perPage: number) =>
    ['website-blog', 'list', { search, page, perPage }] as const,
  categories: (search: string, page: number) =>
    ['website-blog', 'categories', { search, page }] as const,
  categoriesAll: ['website-blog', 'categories', 'all'] as const,
};

export const useBlogs = (search: string, page: number, perPage: number, enabled: boolean) =>
  useQuery({
    queryKey: websiteBlogKeys.list(search, page, perPage),
    queryFn: () => websiteBlogService.getBlogs({ search, page, perPage }),
    enabled,
  });

export const useBlogCategories = (search: string, page: number, enabled: boolean) =>
  useQuery({
    queryKey: websiteBlogKeys.categories(search, page),
    queryFn: () => websiteBlogService.getCategories({ search, page }),
    enabled,
  });

/** Full category list used by the blog form's select (live fetches it once). */
export const useAllBlogCategories = (enabled: boolean) =>
  useQuery({
    queryKey: websiteBlogKeys.categoriesAll,
    queryFn: () => websiteBlogService.getCategories({ page: 1 }),
    enabled,
    staleTime: 5 * 60 * 1000,
  });

export const useSaveBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      slug,
      values,
      files,
    }: {
      slug?: string;
      values: BlogFormValues;
      files?: BlogFiles;
    }) =>
      slug
        ? websiteBlogService.updateBlog(slug, values, files)
        : websiteBlogService.createBlog(values, files),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBlogKeys.all });
    },
  });
};

export const useDeleteBlog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (idOrSlug: string | number) => websiteBlogService.deleteBlog(idOrSlug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBlogKeys.all });
    },
  });
};

export const useSaveBlogCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id?: string | number;
      values: BlogCategoryFormValues;
    }) =>
      id
        ? websiteBlogService.updateCategory(id, values)
        : websiteBlogService.createCategory(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBlogKeys.all });
    },
  });
};

export const useDeleteBlogCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string | number) => websiteBlogService.deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBlogKeys.all });
    },
  });
};
