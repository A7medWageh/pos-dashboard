import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { aboutService } from '../services/aboutService';
import { AboutSavePayload, CompanyMilestone, TeamMember } from '../types/about.types';

export const aboutKeys = {
  all: ['website-about'] as const,
};

export const useWebsiteAbout = () => {
  return useQuery({
    queryKey: aboutKeys.all,
    queryFn: () => aboutService.getAboutData(),
  });
};

export const useSaveAbout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AboutSavePayload) => aboutService.saveAll(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};

export const useAddMilestone = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dto, image }: { dto: Omit<CompanyMilestone, 'id'>; image: File | null }) =>
      aboutService.addMilestone(dto, image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};

export const useUpdateMilestone = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dto, image }: { dto: CompanyMilestone; image: File | null }) =>
      aboutService.updateMilestone(dto, image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};

export const useDeleteMilestone = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => aboutService.deleteMilestone(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};

export const useAddTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dto, image }: { dto: Omit<TeamMember, 'id'>; image: File | null }) =>
      aboutService.addTeamMember(dto, image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};

export const useUpdateTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dto, image }: { dto: TeamMember; image: File | null }) =>
      aboutService.updateTeamMember(dto, image),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};

export const useDeleteTeamMember = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => aboutService.deleteTeamMember(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: aboutKeys.all });
    },
  });
};
