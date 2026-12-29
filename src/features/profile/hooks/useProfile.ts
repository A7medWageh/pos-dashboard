import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileService } from '../services/profileService';
import { useAuthStore } from '@/features/auth/store/authStore';
import {
  UpdateUserProfileDto,
  UpdateUserSecurityDto,
  UserNotificationSettings,
  UserPreferencesSettings,
} from '../types/profile.types';

export const profileKeys = {
  all: ['user-profile'] as const,
  profile: () => [...profileKeys.all, 'details'] as const,
  notifications: () => [...profileKeys.all, 'notifications'] as const,
  preferences: () => [...profileKeys.all, 'preferences'] as const,
};

export const useProfile = () => {
  return useQuery({
    queryKey: profileKeys.profile(),
    queryFn: () => profileService.getProfile(),
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);
  return useMutation({
    mutationFn: (dto: UpdateUserProfileDto) => profileService.updateProfile(dto),
    onSuccess: (profile) => {
      queryClient.invalidateQueries({ queryKey: profileKeys.all });
      const current = useAuthStore.getState().user;
      if (current) {
        setUser({ ...current, name: profile.fullName, email: profile.email, phone: profile.phone });
      }
    },
  });
};

export const useUpdatePassword = () => {
  return useMutation({
    mutationFn: (dto: UpdateUserSecurityDto) => profileService.updatePassword(dto),
  });
};

export const useNotificationSettings = () => {
  return useQuery({
    queryKey: profileKeys.notifications(),
    queryFn: () => profileService.getNotificationSettings(),
  });
};

export const useUpdateNotificationSettings = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: Partial<UserNotificationSettings>) =>
      profileService.updateNotificationSettings(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.notifications() });
    },
  });
};

export const useUserPreferences = () => {
  return useQuery({
    queryKey: profileKeys.preferences(),
    queryFn: () => profileService.getPreferences(),
  });
};

export const useUpdateUserPreferences = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: Partial<UserPreferencesSettings>) =>
      profileService.updatePreferences(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.preferences() });
    },
  });
};

