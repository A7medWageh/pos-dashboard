import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { authStorage } from '@/services/api/client';

export const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  if (!authStorage.getToken()) {
    return <Navigate to="/auth/login" replace state={{ from: location.pathname }} />;
  }
  return <>{children}</>;
};
