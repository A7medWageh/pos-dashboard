import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import { UserProfile } from '../types/profile.types';
import { useUpdateProfile } from '../hooks/useProfile';

interface ProfileInfoTabProps {
  profile: UserProfile;
}

export const ProfileInfoTab: React.FC<ProfileInfoTabProps> = ({ profile }) => {
  const toast = useToast();
  const updateMutation = useUpdateProfile();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [jobTitle, setJobTitle] = useState(profile.jobTitle);
  const [bio, setBio] = useState(profile.bio);

  useEffect(() => {
    setFullName(profile.fullName);
    setEmail(profile.email);
    setPhone(profile.phone);
    setJobTitle(profile.jobTitle);
    setBio(profile.bio);
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateMutation.mutateAsync({
        fullName,
        email,
        phone,
        jobTitle,
        bio,
      });
      toast.success(tr('تم حفظ التغييرات بنجاح'));
    } catch {
      toast.error(tr('حدث خطأ أثناء حفظ التغييرات'));
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Row 1: الاسم الكامل (يمين) والبريد الإلكتروني (يسار) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={tr('الاسم الكامل')}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={tr('محمد الإداري')}
            required
          />
          <Input
            label={tr('البريد الإلكتروني')}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@alam.com"
            dir="ltr"
            className="text-left font-mono"
            required
          />
        </div>

        {/* Row 2: المسمى الوظيفي (يمين) ورقم الهاتف (يسار) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={tr('المسمى الوظيفي')}
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder={tr('مدير النظام')}
            required
          />
          <Input
            label={tr('رقم الهاتف')}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+965 9900 0001"
            dir="ltr"
            className="text-left font-mono"
            required
          />
        </div>

        {/* Row 3: السيرة الذاتية */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 text-right">
            {tr('السيرة الذاتية')}
          </label>
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder=""
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-brand-primary leading-relaxed"
          />
        </div>

        {/* Save Button */}
        <div className="pt-2 flex justify-end">
          <Button
            type="submit"
            variant="primary"
            isLoading={updateMutation.isPending}
            className="px-6 py-2.5 text-xs inline-flex items-center justify-center gap-2 bg-[#1b55c6] hover:bg-blue-800 text-white font-semibold rounded-xl"
            leftIcon={<Save className="w-4 h-4 shrink-0" />}
          >
            {tr('حفظ التغييرات')}
          </Button>
        </div>
      </form>
    </div>
  );
};
