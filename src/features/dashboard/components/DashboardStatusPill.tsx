import React from 'react';

export type DashboardStatusTone = 'success' | 'warning' | 'destructive' | 'info' | 'neutral';

export const DashboardStatusPill: React.FC<{ tone?: DashboardStatusTone; children: React.ReactNode }> = ({
  tone = 'neutral',
  children,
}) => <span className={`dashboard-status-pill is-${tone}`}>{children}</span>;
