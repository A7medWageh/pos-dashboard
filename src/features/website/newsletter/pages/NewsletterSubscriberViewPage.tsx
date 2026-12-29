import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { tr } from '@/i18n';
import { useNewsletterSubscriber } from '../hooks/useNewsletter';
import { formatNewsletterDate } from '../services/newsletterService';
import '../newsletter.css';

const BackArrowIcon: React.FC<{ rtl: boolean }> = ({ rtl }) => (
  <svg
    aria-hidden="true"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="currentColor"
      d={
        rtl
          ? 'M20 11v2H8l5.5 5.5l-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5L8 11h12Z'
          : 'M4 11v2h12l-5.5 5.5l1.42 1.42L19.84 12l-7.92-7.92L10.5 5.5L16 11H4Z'
      }
    />
  </svg>
);

const SpinnerIcon: React.FC = () => (
  <svg
    className="newsletter-spinner"
    viewBox="0 0 48 48"
    width="48"
    height="48"
    role="progressbar"
    aria-label="loading"
  >    <circle
      cx="24"
      cy="24"
      r="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

export const NewsletterSubscriberViewPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isRtl } = useI18n();
  const query = useNewsletterSubscriber(id);
  const subscriber = query.data;

  return (
    <section className="newsletter-view-page" id={id}>
      <div className="newsletter-view-page__back">
        <button
          type="button"
          className="newsletter-view-page__back-btn"
          aria-label={tr('رجوع')}
          onClick={() => navigate(-1)}
        >
          <BackArrowIcon rtl={isRtl} />
        </button>
      </div>

      {query.isPending ? (
        <div className="newsletter-view-page__row newsletter-view-page__row--center">
          <div className="newsletter-view-page__spinner">
            <SpinnerIcon />
          </div>
        </div>
      ) : subscriber ? (
        <div className="newsletter-view-page__row">
          <div className="newsletter-view-page__col">
            <div className="newsletter-view-card">
              <div className="newsletter-view-card__text">
                <h6 className="newsletter-view-card__title">
                  {tr('تفاصيل المشترك')}
                </h6>
                <hr className="newsletter-view-card__divider" />
                <div className="newsletter-view-list">
                  <div className="newsletter-view-list__item">
                    <div className="newsletter-view-list__title">
                      <span className="newsletter-view-list__label">
                        {tr('الرقم التعريفي')}
                      </span>
                      <span className="newsletter-view-list__value">: {subscriber.id}</span>
                    </div>
                  </div>
                  <div className="newsletter-view-list__item">
                    <div className="newsletter-view-list__title">
                      <span className="newsletter-view-list__label">
                        {tr('البريد الالكتروني')}
                      </span>
                      <span className="newsletter-view-list__value">
                        : {subscriber.email}
                      </span>
                    </div>
                  </div>
                  <div className="newsletter-view-list__item">
                    <div className="newsletter-view-list__title">
                      <span className="newsletter-view-list__label">{tr('الحالة')}</span>
                      <span
                        className={`nl-chip ${
                          subscriber.isActive ? 'nl-chip--success' : 'nl-chip--warning'
                        } newsletter-view-list__chip`}
                      >
                        {subscriber.isActive ? tr('نشط') : tr('غير نشط')}
                      </span>
                    </div>
                  </div>
                  <div className="newsletter-view-list__item">
                    <div className="newsletter-view-list__title">
                      <span className="newsletter-view-list__label">
                        {tr('تم الانشاء  في')}
                      </span>
                      <span className="newsletter-view-list__value">
                        {' : '}
                        {formatNewsletterDate(subscriber.createdAt, 'long')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="newsletter-view-page__row">
          <div className="newsletter-view-page__col">
            <div className="newsletter-view-error">
              <h1 className="newsletter-view-error__code">400</h1>
              <h5 className="newsletter-view-error__text">
                {tr('لا توجد نتائج عند البحث بالبيانات المعطاة')} ⚠️
              </h5>
            </div>
            <div className="newsletter-view-error__avatar">
              <img className="newsletter-view-error__image" src="/images/404.png" alt="" />
              <Link to="/" className="newsletter-view-error__btn">
                {tr('العودة الرئيسية')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
