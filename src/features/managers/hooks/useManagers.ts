import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { managerService } from '../services/managerService';
import { CreateManagerDto, UpdateManagerDto } from '../types/manager.types';
import { useToast } from '@/components/feedback/Toast';

export function useManagers(searchQuery?: string, page = 1) {
  return useQuery({
    queryKey: ['managers', searchQuery, page],
    queryFn: () => managerService.getManagers(searchQuery, page),
  });
}

export function useCreateManager() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (dto: CreateManagerDto) => managerService.createManager(dto),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['managers'] });
      success(res.message || 'تمت إضافة المدير بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر إضافة المدير');
    },
  });
}

export function useUpdateManager() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (dto: UpdateManagerDto) => managerService.updateManager(dto),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['managers'] });
      success(res.message || 'تم تعديل بيانات المدير بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر تعديل بيانات المدير');
    },
  });
}

export function useDeleteManager() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (id: string) => managerService.deleteManager(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['managers'] });
      success(res.message || 'تم حذف المدير بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر حذف المدير');
    },
  });
}

