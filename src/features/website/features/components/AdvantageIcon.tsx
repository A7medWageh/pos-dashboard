import React from 'react';
import { ADVANTAGE_ICON_BODIES } from '../iconData';
import { isImageUrl, resolveIconBody, resolveImageUrl } from '../iconUtils';

export interface AdvantageIconProps {
  icon?: string | null;
  size?: number | string;
  fallback?: string;
  className?: string;
}

function numericSize(size: number | string): number {
  if (typeof size === 'number') return size;
  const parsed = parseInt(String(size), 10);
  return Number.isNaN(parsed) ? 20 : parsed;
}

export const AdvantageIcon: React.FC<AdvantageIconProps> = ({
  icon,
  size = 20,
  fallback = 'star-outline',
  className,
}) => {
  const dimension = numericSize(size);
  const raw = icon ? String(icon).trim() : '';

  if (isImageUrl(raw)) {
    return (
      <img
        src={resolveImageUrl(raw)}
        width={dimension}
        height={dimension}
        className={['advantage-icon-img', className].filter(Boolean).join(' ')}
        alt=""
      />
    );
  }

  const body = resolveIconBody(raw);
  if (body) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={dimension}
        height={dimension}
        className={['advantage-icon-svg', className].filter(Boolean).join(' ')}
        aria-hidden="true"
        role="img"
        dangerouslySetInnerHTML={{ __html: body }}
      />
    );
  }

  if (raw && raw.length <= 4) {
    return <span className={['advantage-icon-plain', className].filter(Boolean).join(' ')}>{icon}</span>;
  }

  const fallbackBody =
    resolveIconBody(fallback || 'star-outline') ??
    ADVANTAGE_ICON_BODIES['star-outline'] ??
    '';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={dimension}
      height={dimension}
      className={['advantage-icon-svg', className].filter(Boolean).join(' ')}
      aria-hidden="true"
      role="img"
      dangerouslySetInnerHTML={{ __html: fallbackBody }}
    />
  );
};
