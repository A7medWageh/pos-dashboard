import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export const Skeleton = ({
  className,
  variant = 'rectangular',
  width,
  height,
  style,
  ...props
}: SkeletonProps) => {
  const variants = {
    text: 'h-4 w-full rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return (
    <div
      className={cn(
        'animate-pulse bg-slate-200 dark:bg-dark-cardHover/70',
        variants[variant],
        className
      )}
      style={{
        width,
        height,
        ...style,
      }}
      {...props}
    />
  );
};

export const SkeletonTable = ({ rows = 5 }: { rows?: number }) => (
  <div className="w-full space-y-3 p-4">
    <div className="flex gap-4">
      <Skeleton height={28} className="w-1/4" />
      <Skeleton height={28} className="w-1/4" />
      <Skeleton height={28} className="w-1/4" />
      <Skeleton height={28} className="w-1/4" />
    </div>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex gap-4 items-center py-2 border-b border-slate-100 dark:border-dark-border/40">
        <Skeleton height={20} className="w-1/4" />
        <Skeleton height={20} className="w-1/4" />
        <Skeleton height={20} className="w-1/4" />
        <Skeleton height={20} className="w-1/4" />
      </div>
    ))}
  </div>
);

