import React from 'react';
import { Star } from 'lucide-react';
import { tr } from '@/i18n';

export const reviewRatingLabel = (rating: number): string => `${rating}/5`;

export const ReviewRating: React.FC<{ rating: number; showLabel?: boolean }> = ({
  rating,
  showLabel = true,
}) => (
  <div className="flex items-center gap-0.5" aria-label={`${tr('التقييم')} ${rating} ${tr('من')} 5`}>
    {Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-dark-border'
        }`}
      />
    ))}
    {showLabel && (
      <span className="text-xs font-semibold text-slate-600 dark:text-dark-muted mr-1">
        {reviewRatingLabel(rating)}
      </span>
    )}
  </div>
);
