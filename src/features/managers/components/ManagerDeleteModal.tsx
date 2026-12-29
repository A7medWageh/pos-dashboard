import React from 'react';
import { ConfirmDialog } from '@/components/feedback/ConfirmDialog';
import { Manager } from '../types/manager.types';
import { useDeleteManager } from '../hooks/useManagers';

export interface ManagerDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  manager: Manager | null;
}

export const ManagerDeleteModal: React.FC<ManagerDeleteModalProps> = ({
  isOpen,
  onClose,
  manager,
}) => {
  const deleteMutation = useDeleteManager();

  if (!manager) return null;

  const handleConfirm = async () => {
    await deleteMutation.mutateAsync(manager.id);
    onClose();
  };

  return (
    <ConfirmDialog
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleConfirm}
      itemName={manager.fullName}
      isLoading={deleteMutation.isPending}
    />
  );
};

