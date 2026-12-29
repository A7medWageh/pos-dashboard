import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Sun, Moon, Store, CreditCard, ChartNoAxesCombined } from 'lucide-react';
import '../login.css';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '@/stores/themeStore';
import { useI18n } from '@/i18n/useI18n';
import { useLangStore } from '@/i18n/useI18n';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const setSession = useAuthStore((s) => s.setSession);
  const { theme, toggleTheme } = useThemeStore();
  const { lang, isRtl, tk, t } = useI18n();
  const setLang = useLangStore((s) => s.setLang);

  const dateLine =
    lang === 'ar'
      ? new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(new Date())
      : new Intl.DateTimeFormat('en-GB', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(new Date());

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);
    try {
      const { accessToken, user } = await authService.login({ email: email.trim(), password });
      setSession(accessToken, user);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : tk('login_cardinals'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page" dir={isRtl ? 'rtl' : 'ltr'}>
      <aside className="login-page__brand" aria-label="7L Central">
        <div className="login-page__brand-content">
          <div className="login-page__brand-main">
            <div className="login-page__welcome-pill">
              {isRtl ? 'لوحة التحكم المركزية' : 'Central Dashboard'}
            </div>
            <h1 className="login-page__brand-title">
              {isRtl ? 'منشآتك كلها، من مكان واحد' : 'All your businesses, from one place'}
            </h1>
            <p className="login-page__brand-subtitle">
              {isRtl
                ? 'تابع المنشآت المشتركة والاشتراكات والمبيعات، وتواصل مع عملائك من لوحة واحدة.'
                : 'Manage businesses, subscriptions and sales, and communicate with customers from one dashboard.'}
            </p>
            <ul className="login-page__features">
              <li className="login-page__feature">
                <span className="login-page__feature-icon"><Store size={18} /></span>
                <span>{isRtl ? 'إدارة المنشآت والفروع' : 'Business & branch management'}</span>
              </li>
              <li className="login-page__feature">
                <span className="login-page__feature-icon"><CreditCard size={18} /></span>
                <span>{isRtl ? 'الاشتراكات والباقات والتجديد' : 'Subscriptions, packages & renewals'}</span>
              </li>
              <li className="login-page__feature">
                <span className="login-page__feature-icon"><ChartNoAxesCombined size={18} /></span>
                <span>{isRtl ? 'تقارير المبيعات بالريال السعودي' : 'SAR sales reports'}</span>
              </li>
            </ul>
          </div>
          <div className="login-page__date">{dateLine}</div>
        </div>
      </aside>

      <section className="login-page__form-side">
        <div className="login-page__topbar">
          <div className="login-page__controls">
            <button
              type="button"
              className="login-page__icon-button"
              onClick={toggleTheme}
              title={t('تبديل المظهر')}
              aria-label={t('تبديل المظهر')}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              type="button"
              className="login-page__icon-button is-language"
              onClick={() => setLang(isRtl ? 'en' : 'ar')}
              title={isRtl ? 'English' : 'العربية'}
              aria-label={`${tk('language')}: ${isRtl ? 'English' : 'العربية'}`}
            >
              {isRtl ? 'EN' : 'ع'}
            </button>
          </div>
          <div className="login-page__brandmark">
            <span className="login-page__brandmark-text">7L <span>Central</span></span>
            <img
              className="login-page__brandmark-logo"
              src="/newLogo.png"
              alt="7L"
            />
          </div>
        </div>

        <div className="login-page__form-wrap">
          <p className="login-page__eyebrow">◆ {tk('login_eyebrow')}</p>
          <h1 className="login-page__title">{tk('login_title')}</h1>
          <p className="login-page__subtitle">{tk('login_subtitle')}</p>

          <form onSubmit={handleSubmit} className="login-page__form">
            <div className="login-page__field">
              <label htmlFor="login-email" className="login-page__label">{tk('email')}</label>
              <div className="login-page__input-wrap">
                <input
                  id="login-email"
                  className="login-page__input"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@company.com"
                />
                <Mail className="login-page__input-icon is-end" size={18} />
              </div>
            </div>

            <div className="login-page__field">
              <label htmlFor="login-password" className="login-page__label">{tk('password')}</label>
              <div className="login-page__input-wrap">
                <input
                  id="login-password"
                  className="login-page__input"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••••"
                />
                <button
                  type="button"
                  className="login-page__password-toggle"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? tk('hide_password') : tk('show_password')}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                <Lock className="login-page__input-icon is-start" size={18} />
              </div>
            </div>

            {error ? <div className="login-page__error">{error}</div> : null}

            <button type="submit" className="login-page__submit" disabled={loading}>
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <ArrowLeft size={18} />
                  {tk('login')}
                </>
              )}
            </button>
          </form>
        </div>

        <footer className="login-page__footer">
          <span className="login-page__copyright">© 2026 7L</span>
          <span>{dateLine}</span>
        </footer>
      </section>
    </main>
  );
};
