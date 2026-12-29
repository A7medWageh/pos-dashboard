import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 space-y-4">
      <div className="text-7xl font-extrabold text-brand-600 dark:text-sky-400 font-sans">
        404
      </div>
      <h2 className="text-xl font-bold text-slate-800 dark:text-dark-text">
        {tr('الصفحة غير موجودة')}
      </h2>
      <p className="text-xs text-slate-500 dark:text-dark-muted max-w-sm">
        {tr('عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى عنوان آخر.')}
      </p>
      <Button
        variant="primary"
        size="md"
        leftIcon={<Home className="w-4 h-4" />}
        onClick={() => navigate('/')}
      >
        {tr('العودة للرئيسية')}
      </Button>
    </div>
  );
};

