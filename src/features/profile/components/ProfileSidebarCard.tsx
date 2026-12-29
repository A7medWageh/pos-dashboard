import React from 'react';
import { Camera } from 'lucide-react';
import { tr } from '@/i18n';
import { UserProfile } from '../types/profile.types';

interface ProfileSidebarCardProps {
  profile: UserProfile;
}

export const ProfileSidebarCard: React.FC<ProfileSidebarCardProps> = ({ profile }) => {
  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
      {/* Top Header Strip */}
      <div className="bg-[#1b2b4e] text-white px-5 py-3 font-semibold text-xs text-right">
        {tr('الاعدادات العامة')}
      </div>

      {/* Profile Details */}
      <div className="p-6 text-center">
        {/* Avatar Circle */}
        <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-slate-200 dark:ring-slate-700 mx-auto shadow-md mb-3 bg-slate-100 dark:bg-dark-card flex items-center justify-center">
          <img
            src="/images/avatar.svg"
            alt={profile.fullName}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/avatar.png';
            }}
          />
        </div>

        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          {profile.fullName}
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-normal mt-0.5 mb-3" dir="ltr">
          {profile.email} • {profile.jobTitle}
        </p>

        {/* Change Photo Button */}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>{tr('تغيير الصورة')}</span>
        </button>

        {/* Divider */}
        <div className="my-5 border-t border-slate-100 dark:border-slate-800" />

        {/* 3 Stats Row */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 block mb-0.5">
              {tr('تاريخ الانضمام')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {profile.joinedDate}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 block mb-0.5">
              {tr('آخر دخول')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {profile.lastLogin}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 dark:text-slate-500 block mb-0.5">
              {tr('الدور')}
            </span>
            <span className="font-semibold text-brand-primary dark:text-blue-400">
              {profile.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

