import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { ApplicationItem, ApplicationPackage } from '../types/application.types';

export interface PackagesOverlayProps {
  feature: ApplicationItem;
  onClose: () => void;
  onAdd: () => void;
  onEdit: (pkg: ApplicationPackage) => void;
  onDelete: (pkg: ApplicationPackage) => void;
  onToggle: (pkg: ApplicationPackage) => void;
}

const BoxIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={size === 15 ? 2 : 1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const PlusIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M6 2.5V9.5M2.5 6H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PencilIcon: React.FC = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M6.41666 2.91684H3.49999C3.19058 2.91684 2.89383 3.03976 2.67504 3.25855C2.45624 3.47734 2.33333 3.77409 2.33333 4.08351V10.5002C2.33333 10.8096 2.45624 11.1063 2.67504 11.3251C2.89383 11.5439 3.19058 11.6668 3.49999 11.6668H9.91666C10.2261 11.6668 10.5228 11.5439 10.7416 11.3251C10.9604 11.1063 11.0833 10.8096 11.0833 10.5002V7.58351M10.2585 2.09201C10.3661 1.98058 10.4949 1.8917 10.6372 1.83056C10.7795 1.76941 10.9326 1.73723 11.0875 1.73588C11.2424 1.73454 11.3961 1.76406 11.5394 1.82272C11.6828 1.88138 11.8131 1.96801 11.9226 2.07755C12.0322 2.18709 12.1188 2.31735 12.1775 2.46073C12.2361 2.60411 12.2656 2.75774 12.2643 2.91264C12.2629 3.06755 12.2308 3.22064 12.1696 3.36298C12.1085 3.50532 12.0196 3.63405 11.9082 3.74168L6.89966 8.75018H5.24999V7.10051L10.2585 2.09201Z"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon: React.FC = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M11.0833 4.08333L10.5776 11.1662C10.5566 11.4605 10.4249 11.736 10.209 11.9371C9.99304 12.1382 9.70891 12.25 9.41383 12.25H4.58616C4.29108 12.25 4.00695 12.1382 3.79101 11.9371C3.57507 11.736 3.44336 11.4605 3.42241 11.1662L2.91666 4.08333M5.83333 6.41667V9.91667M8.16666 6.41667V9.91667M8.74999 4.08333V2.33333C8.74999 2.17862 8.68854 2.03025 8.57914 1.92085C8.46974 1.81146 8.32137 1.75 8.16666 1.75H5.83333C5.67862 1.75 5.53025 1.81146 5.42085 1.92085C5.31145 2.03025 5.24999 2.17862 5.24999 2.33333V4.08333M2.33333 4.08333H11.6667"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg className="package-card__check-icon" width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PackagesOverlay: React.FC<PackagesOverlayProps> = ({
  feature,
  onClose,
  onAdd,
  onEdit,
  onDelete,
  onToggle,
}) => {
  const { lang } = useI18n();
  const isFreePlan = feature.plan === 'free';
  const packages = feature.packages;

  return (
    <div className="packages-overlay">
      <div className="packages-overlay__header">
        <div className="packages-overlay__title-group">
          <div className="packages-overlay__title-row">
            <div className="packages-overlay__icon-badge">
              <BoxIcon size={15} />
            </div>
            <h4 className="packages-overlay__title">
              {appT(lang, 'packagesOf')} {feature.title}
            </h4>
            <span className="packages-overlay__badge">
              {packages.length} {appT(lang, 'availablePackages')}
            </span>
          </div>
        </div>
        <div className="packages-overlay__actions">
          {isFreePlan ? null : (
            <button type="button" className="packages-overlay__add-btn" onClick={onAdd}>
              <PlusIcon />
              <span>{appT(lang, 'addPackage')}</span>
            </button>
          )}
          <button
            type="button"
            className="packages-overlay__close-btn"
            title={appT(lang, 'close')}
            aria-label={appT(lang, 'close')}
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="packages-overlay__body">
        {packages.length === 0 ? (
          <div className="packages-overlay__empty">
            <div className="packages-overlay__empty-icon">
              <BoxIcon size={32} />
            </div>
            <p className="packages-overlay__empty-text">{appT(lang, 'noPackagesAvailable')}</p>
            {isFreePlan ? null : (
              <button type="button" className="packages-overlay__add-btn" onClick={onAdd}>
                <PlusIcon />
                <span>{appT(lang, 'addPackage')}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="packages-grid">
            {packages.map((pkg) => {
              const displayTitle =
                lang === 'en' ? pkg.titleEn || pkg.titleAr : pkg.titleAr || pkg.titleEn;
              const limitCount = pkg.items[0]?.limit ?? pkg.limit ?? 5;

              return (
                <div
                  key={pkg.id}
                  className={[
                    'package-card',
                    pkg.isRecommended ? 'is-recommended' : '',
                    pkg.isPremium ? 'is-premium' : '',
                    !pkg.isRecommended && !pkg.isPremium ? 'is-basic' : '',
                    !pkg.isActive ? 'is-inactive' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {pkg.isRecommended ? (
                    <div className="package-card__accent-strip package-card__accent-strip--recommended" />
                  ) : pkg.isPremium ? (
                    <div className="package-card__accent-strip package-card__accent-strip--premium" />
                  ) : null}

                  <div className="package-card__top">
                    <div className="package-card__badges">
                      {pkg.isRecommended ? (
                        <>
                          <span className="package-badge package-badge--recommended">
                            {'⭐ '}
                            {appT(lang, 'recommended')}
                          </span>
                          <span className="package-badge package-badge--pro">
                            {appT(lang, 'professional')}
                          </span>
                        </>
                      ) : pkg.isPremium ? (
                        <>
                          <span className="package-badge package-badge--premium">
                            {'✦ '}
                            {appT(lang, 'featured')}
                          </span>
                          <span className="package-badge package-badge--enterprise">
                            {appT(lang, 'featured')}
                          </span>
                        </>
                      ) : (
                        <span className="package-badge package-badge--basic">{appT(lang, 'basic')}</span>
                      )}
                    </div>
                    <div className="package-card__actions">
                      <label
                        className="package-card__switch"
                        title={appT(lang, pkg.isActive ? 'active' : 'inactive')}
                      >
                        <input type="checkbox" checked={pkg.isActive} onChange={() => onToggle(pkg)} />
                        <span className="package-card__switch-slider" />
                      </label>
                      <button
                        type="button"
                        className="package-card__btn package-card__btn--edit"
                        title={appT(lang, 'edit')}
                        aria-label={appT(lang, 'edit')}
                        onClick={() => onEdit(pkg)}
                      >
                        <PencilIcon />
                      </button>
                      <button
                        type="button"
                        className="package-card__btn package-card__btn--delete"
                        title={appT(lang, 'delete')}
                        aria-label={appT(lang, 'delete')}
                        onClick={() => onDelete(pkg)}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>

                  <div className="package-card__content">
                    <h5 className="package-card__title">{displayTitle}</h5>
                    <span className="package-card__subtitle" dir="ltr">
                      {pkg.titleEn || pkg.slug}
                    </span>

                    <div className="package-card__price-box">
                      <div className="package-card__price-row">
                        <span className="package-card__price">{pkg.price}</span>
                        <span className="package-card__currency">{appT(lang, 'sar')}</span>
                        {pkg.priceBeforeDiscount > pkg.price ? (
                          <span className="package-card__old-price">{pkg.priceBeforeDiscount}</span>
                        ) : null}
                      </div>
                      <div className="package-card__period">
                        {' / '}
                        {pkg.period === 'year' ? appT(lang, 'yearly') : appT(lang, 'monthly')}
                        {' · '}
                        {appT(lang, 'untilUsers', { count: limitCount })}
                      </div>
                    </div>

                    {pkg.items.length > 0 ? (
                      <div className="package-card__items-list">
                        {pkg.items.map((item, index) => (
                          <div key={item.id ?? index} className="package-card__item">
                            <div className="package-card__check-wrap">
                              <CheckIcon />
                            </div>
                            <span className="package-card__item-text">
                              {item.titleAr || item.titleEn || item.slug}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
