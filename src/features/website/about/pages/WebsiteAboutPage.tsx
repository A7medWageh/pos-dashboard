import React, { useEffect, useRef, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useToast } from '@/components/feedback/Toast';
import { QuillEditor } from '@/components/ui/QuillEditor';
import { tr } from '@/i18n';
import {
  useAddMilestone,
  useAddTeamMember,
  useDeleteMilestone,
  useDeleteTeamMember,
  useSaveAbout,
  useUpdateMilestone,
  useUpdateTeamMember,
  useWebsiteAbout,
} from '../hooks/useWebsiteAbout';
import {
  BannerSlot,
  CompanyMilestone,
  CoreValuesSection,
  SectionCard,
  TeamMember,
  WebsiteAboutData,
} from '../types/about.types';
import { MilestoneDialog } from '../components/MilestoneDialog';
import { TeamMemberDialog } from '../components/TeamMemberDialog';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import '../about.css';
import '../about-page.css';

type BannerKey = 'smallBanners' | 'mediumBanners' | 'largeBanners';

const BANNER_GROUPS: { key: BannerKey; title: string; min: number }[] = [
  { key: 'smallBanners', title: 'الصورة الصغيرة', min: 2 },
  { key: 'mediumBanners', title: 'الصورة لأجهزة التابلت', min: 1 },
  { key: 'largeBanners', title: 'الصورة لأجهزة سطح المكتب', min: 1 },
];

const MAX_BANNERS = 12;

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ImageIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="m21 15-5-5L5 21" />
  </svg>
);

const PlusIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z" />
  </svg>
);

const EditIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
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
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M11.0833 4.08333L10.5776 11.1662C10.5566 11.4605 10.4249 11.736 10.209 11.9371C9.99304 12.1382 9.70891 12.25 9.41383 12.25H4.58616C4.29108 12.25 4.00695 12.1382 3.79101 11.9371C3.57507 11.736 3.44336 11.4605 3.42241 11.1662L2.91666 4.08333M5.83333 6.41667V9.91667M8.16666 6.41667V9.91667M8.74999 4.08333V2.33333C8.74999 2.17862 8.68854 2.03025 8.57914 1.92085C8.46974 1.81146 8.32137 1.75 8.16666 1.75H5.83333C5.67862 1.75 5.53025 1.81146 5.42085 1.92085C5.31145 2.03025 5.24999 2.17862 5.24999 2.33333V4.08333M2.33333 4.08333H11.6667"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashOutlineIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9 3V4H4V6H5V19A2 2 0 0 0 7 21H17A2 2 0 0 0 19 19V6H20V4H15V3H9M17 19H7V6H17V19M9 8V17H11V8H9M13 8V17H15V8H13Z" />
  </svg>
);

const ThumbPlaceholderIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="m21 15-5-5L5 21" />
  </svg>
);

const AlertIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 9V14M12 17.5V18M10.29 3.86L1.82 18C1.64537 18.3024 1.55296 18.6453 1.55199 18.9945C1.55101 19.3437 1.64151 19.6871 1.81445 19.9905C1.98738 20.2939 2.23675 20.5467 2.53771 20.7239C2.83867 20.901 3.1805 20.9962 3.53 21H20.47C20.8195 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0126 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32313 12.9812 3.15449C12.6817 2.98585 12.3437 2.89746 12 2.89746C11.6563 2.89746 11.3183 2.98585 11.0188 3.15449C10.7193 3.32313 10.4683 3.56611 10.29 3.86Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface FieldGroupProps {
  label: string;
  children: React.ReactNode;
}

const FieldGroup: React.FC<FieldGroupProps> = ({ label, children }) => (
  <div className="about-field-group">
    <label className="about-field-label">{label}</label>
    {children}
  </div>
);

interface TextFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dir?: 'rtl' | 'ltr';
}

const TextField: React.FC<TextFieldProps> = ({ value, onChange, placeholder, dir }) => (
  <div className="v-input about-custom-input">
    <div className="v-input__control">
      <div className="v-field">
        <div className="v-field__field">
          <input
            type="text"
            className="v-field__input"
            value={value}
            dir={dir}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      </div>
    </div>
  </div>
);

const TextAreaField: React.FC<TextFieldProps> = ({ value, onChange, placeholder, dir }) => (
  <div className="v-input about-custom-input">
    <div className="v-input__control">
      <div className="v-field">
        <div className="v-field__field">
          <textarea
            rows={3}
            className="v-field__input"
            value={value}
            dir={dir}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        </div>
      </div>
    </div>
  </div>
);

interface ImagePickerProps {
  value: string;
  onPick: (file: File) => void;
  onRemove: () => void;
  variant: 'cover' | 'compact';
  label?: string;
}

const ImagePicker: React.FC<ImagePickerProps> = ({ value, onPick, onRemove, variant, label }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const openPicker = () => inputRef.current?.click();

  if (variant === 'compact') {
    return (
      <label className={`about-compact-upload${value ? ' has-image' : ''}`}>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="d-none"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onPick(file);
            event.target.value = '';
          }}
        />
        {value ? (
          <>
            <img src={value} alt={label ?? ''} className="about-compact-thumb" />
            <button
              type="button"
              className="about-compact-remove"
              aria-label={tr('حذف')}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onRemove();
              }}
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <ImageIcon />
            <span className="about-compact-text">{tr('اضغط لرفع صورة — PNG')}</span>
          </>
        )}
      </label>
    );
  }

  return (
    <div
      className={`about-dashed-upload-zone${value ? ' has-image' : ''}`}
      role="button"
      tabIndex={0}
      onClick={openPicker}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') openPicker();
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="d-none"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onPick(file);
          event.target.value = '';
        }}
      />
      {value ? (
        <div className="about-dashed-preview">
          <img src={value} alt="cover" className="about-dashed-thumb" />
          <div className="about-dashed-info">
            <span className="about-dashed-action">{tr('اضغط لتغيير الصورة')}</span>
            <span className="about-dashed-meta">PNG, JPG حتى 2MB</span>
          </div>
          <button
            type="button"
            className="about-dashed-remove-btn"
            aria-label={tr('حذف')}
            onClick={(event) => {
              event.stopPropagation();
              onRemove();
            }}
          >
            <CloseIcon />
          </button>
        </div>
      ) : (
        <div className="about-dashed-placeholder">
          <div className="about-dashed-icon-wrap">
            <ImageIcon size={26} />
          </div>
          <p className="about-dashed-text">{tr('اضغط لرفع صورة — PNG, JPG حتى 2MB')}</p>
        </div>
      )}
    </div>
  );
};

interface DeleteTarget {
  type: 'milestone' | 'team';
  slug: string;
  label: string;
}

export const WebsiteAboutPage: React.FC = () => {
  const toast = useToast();
  const { data, isLoading, isError, refetch } = useWebsiteAbout();
  const saveMutation = useSaveAbout();
  const addMilestone = useAddMilestone();
  const updateMilestone = useUpdateMilestone();
  const deleteMilestone = useDeleteMilestone();
  const addTeamMember = useAddTeamMember();
  const updateTeamMember = useUpdateTeamMember();
  const deleteTeamMember = useDeleteTeamMember();

  const [form, setForm] = useState<WebsiteAboutData | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [coverRemoved, setCoverRemoved] = useState(false);
  const [ceoFile, setCeoFile] = useState<File | null>(null);
  const [ceoPreview, setCeoPreview] = useState('');
  const [ceoRemoved, setCeoRemoved] = useState(false);
  const [deletedBannerIds, setDeletedBannerIds] = useState<number[]>([]);

  const [milestoneDialogOpen, setMilestoneDialogOpen] = useState(false);
  const [milestoneToEdit, setMilestoneToEdit] = useState<CompanyMilestone | null>(null);
  const [teamDialogOpen, setTeamDialogOpen] = useState(false);
  const [memberToEdit, setMemberToEdit] = useState<TeamMember | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);

  useEffect(() => {
    if (!data) return;
    setForm(data);
    setCoverFile(null);
    setCoverPreview('');
    setCoverRemoved(false);
    setCeoFile(null);
    setCeoPreview('');
    setCeoRemoved(false);
    setDeletedBannerIds([]);
  }, [data]);

  const patchForm = (patch: Partial<WebsiteAboutData>) =>
    setForm((current) => (current ? { ...current, ...patch } : current));

  const patchCore = (patch: Partial<CoreValuesSection>) =>
    setForm((current) =>
      current ? { ...current, coreValues: { ...current.coreValues, ...patch } } : current
    );

  const patchBanner = (key: BannerKey, index: number, patch: Partial<BannerSlot>) =>
    setForm((current) => {
      if (!current) return current;
      const list = current[key].map((banner, i) => (i === index ? { ...banner, ...patch } : banner));
      return { ...current, [key]: list };
    });

  const removeBannerImage = (key: BannerKey, index: number) =>
    setForm((current) => {
      if (!current) return current;
      const banner = current[key][index];
      if (!banner) return current;
      if (banner.id != null) {
        setDeletedBannerIds((ids) => (ids.includes(banner.id as number) ? ids : [...ids, banner.id as number]));
      }
      const list = current[key].map((item, i) => (i === index ? { descAr: '', descEn: '' } : item));
      return { ...current, [key]: list };
    });

  const addBanner = (key: BannerKey) =>
    setForm((current) => {
      if (!current || current[key].length >= MAX_BANNERS) return current;
      return { ...current, [key]: [...current[key], { descAr: '', descEn: '' }] };
    });

  const removeBannerRow = (key: BannerKey, index: number, min: number) =>
    setForm((current) => {
      if (!current || current[key].length <= min) return current;
      const banner = current[key][index];
      if (banner?.id != null) {
        setDeletedBannerIds((ids) => (ids.includes(banner.id as number) ? ids : [...ids, banner.id as number]));
      }
      return { ...current, [key]: current[key].filter((_, i) => i !== index) };
    });

  const patchCard = (index: number, patch: Partial<SectionCard>) =>
    setForm((current) => {
      if (!current) return current;
      const cards = current.coreValues.cards.map((card, i) => (i === index ? { ...card, ...patch } : card));
      return { ...current, coreValues: { ...current.coreValues, cards } };
    });

  const addCard = () =>
    setForm((current) => {
      if (!current) return current;
      const cards = current.coreValues.cards;
      const next: SectionCard = {
        titleAr: '',
        titleEn: '',
        descriptionAr: '',
        descriptionEn: '',
        iconKey: '',
        order: cards.length + 1,
      };
      return { ...current, coreValues: { ...current.coreValues, cards: [...cards, next] } };
    });

  const removeCard = (index: number) =>
    setForm((current) => {
      if (!current) return current;
      const cards = current.coreValues.cards;
      if (cards.length <= 1) {
        return {
          ...current,
          coreValues: {
            ...current.coreValues,
            cards: [{ titleAr: '', titleEn: '', descriptionAr: '', descriptionEn: '', iconKey: '', order: 1 }],
          },
        };
      }
      return {
        ...current,
        coreValues: {
          ...current.coreValues,
          cards: cards.filter((_, i) => i !== index).map((card, i) => ({ ...card, order: i + 1 })),
        },
      };
    });

  const pickBannerFile = (key: BannerKey, index: number, file: File) =>
    patchBanner(key, index, { file, image: URL.createObjectURL(file) });

  const validateBanners = (): boolean => {
    const lists = form ? [...form.smallBanners, ...form.mediumBanners, ...form.largeBanners] : [];
    const invalid = lists.some((banner) => banner.id == null && !banner.file && (banner.descAr.trim() || banner.descEn.trim()));
    if (invalid) {
      toast.error(
        tr('كل بانر يحتاج صورة (ارفع ملفًا جديدًا أو احتفظ بالصورة الحالية).')
      );
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!form || !validateBanners()) return;
    saveMutation.mutate(
      { about: form, coverFile, coverRemoved, deletedBannerIds, ceoFile, ceoRemoved },
      {
        onSuccess: () => toast.success(tr('تم الحفظ بنجاح')),
        onError: () => toast.error(tr('حدث خطأ ما')),
      }
    );
  };

  const handleMilestoneSubmit = (dto: Omit<CompanyMilestone, 'id'>, image: File | null) => {
    if (milestoneToEdit) {
      updateMilestone.mutate(
        { dto: { ...milestoneToEdit, ...dto }, image },
        {
          onSuccess: () => {
            toast.success(tr('تم الحفظ بنجاح'));
            setMilestoneDialogOpen(false);
          },
          onError: () => toast.error(tr('حدث خطأ ما')),
        }
      );
      return;
    }
    addMilestone.mutate(
      { dto, image },
      {
        onSuccess: () => {
          toast.success(tr('تمت الإضافة بنجاح'));
          setMilestoneDialogOpen(false);
        },
        onError: () => toast.error(tr('حدث خطأ ما')),
      }
    );
  };

  const handleTeamSubmit = (dto: Omit<TeamMember, 'id'>, image: File | null) => {
    if (memberToEdit) {
      updateTeamMember.mutate(
        { dto: { ...memberToEdit, ...dto }, image },
        {
          onSuccess: () => {
            toast.success(tr('تم الحفظ بنجاح'));
            setTeamDialogOpen(false);
          },
          onError: () => toast.error(tr('حدث خطأ ما')),
        }
      );
      return;
    }
    addTeamMember.mutate(
      { dto, image },
      {
        onSuccess: () => {
          toast.success(tr('تمت الإضافة بنجاح'));
          setTeamDialogOpen(false);
        },
        onError: () => toast.error(tr('حدث خطأ ما')),
      }
    );
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const mutation = deleteTarget.type === 'milestone' ? deleteMilestone : deleteTeamMember;
    mutation.mutate(deleteTarget.slug, {
      onSuccess: () => {
        toast.success(tr('تم الحذف بنجاح'));
        setDeleteTarget(null);
      },
      onError: () => toast.error(tr('حدث خطأ ما')),
    });
  };

  const coverSource = coverFile ? coverPreview : coverRemoved ? '' : form?.coverImage ?? '';
  const ceoSource = ceoFile ? ceoPreview : ceoRemoved ? '' : form?.ceoImage ?? '';

  return (
    <section className="about-edit-page">
      <PageHeader
        breadcrumbs={[tr('الرئيسية'), tr('الموقع الإلكتروني'), tr('من نحن')]}
        title={tr('من نحن')}
      />

      <div className="about-content-wrapper">
        {isLoading || !form ? (
          isError ? (
            <div className="about-loading-wrapper" style={{ flexDirection: 'column', gap: 12 }}>
              <p className="about-dashed-text">{tr('حدث خطأ ما')}</p>
              <button type="button" className="about-footer-btn about-footer-btn--save" onClick={() => refetch()}>
                {tr('إعادة المحاولة')}
              </button>
            </div>
          ) : (
            <div className="about-loading-wrapper">
              <div className="about-loading-spinner" aria-hidden="true" />
            </div>
          )
        ) : (
          <div className="about-main-card">
            <h2 className="about-card-heading">{tr('محتوى صفحة من نحن')}</h2>

            <form
              className="v-form"
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                handleSave();
              }}
            >
              <div className="about-section-block">
                <div className="about-field-group">
                  <label className="about-field-label">{tr('صورة الغلاف')}</label>
                  <ImagePicker
                    variant="cover"
                    value={coverSource}
                    onPick={(file) => {
                      setCoverFile(file);
                      setCoverPreview(URL.createObjectURL(file));
                      setCoverRemoved(false);
                    }}
                    onRemove={() => {
                      setCoverFile(null);
                      setCoverPreview('');
                      setCoverRemoved(true);
                    }}
                  />
                </div>

                <div className="about-two-cols">
                  <FieldGroup label={tr('العنوان (عربي)')}>
                    <TextField
                      value={form.titleAr}
                      onChange={(value) => patchForm({ titleAr: value })}
                      placeholder={tr('من نحن')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('العنوان (إنجليزي)')}>
                    <TextField
                      value={form.titleEn}
                      onChange={(value) => patchForm({ titleEn: value })}
                      placeholder={tr('من نحن')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>

                <div className="about-two-cols">
                  <FieldGroup label={tr('الوصف الرئيسي (عربي)')}>
                    <TextField
                      value={form.mainDescriptionAr}
                      onChange={(value) => patchForm({ mainDescriptionAr: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('الوصف الرئيسي (إنجليزي)')}>
                    <TextField
                      value={form.mainDescriptionEn}
                      onChange={(value) => patchForm({ mainDescriptionEn: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>

                <div className="about-two-cols">
                  <FieldGroup label={tr('عنوان النجاح (عربي)')}>
                    <QuillEditor
                      value={form.successTitleAr}
                      onChange={(html) => patchForm({ successTitleAr: html })}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('عنوان النجاح (إنجليزي)')}>
                    <QuillEditor
                      value={form.successTitleEn}
                      onChange={(html) => patchForm({ successTitleEn: html })}
                    />
                  </FieldGroup>
                </div>

                <div className="about-two-cols">
                  <FieldGroup label={tr('وصف النجاح (عربي)')}>
                    <TextAreaField
                      value={form.successDescriptionAr}
                      onChange={(value) => patchForm({ successDescriptionAr: value })}
                      placeholder={tr('نحن شركة 7ل، رواد في تقديم حلول نقاط البيع الذكية.')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('وصف النجاح (إنجليزي)')}>
                    <TextAreaField
                      value={form.successDescriptionEn}
                      onChange={(value) => patchForm({ successDescriptionEn: value })}
                      placeholder={tr('نحن شركة 7ل، رواد في تقديم حلول نقاط البيع الذكية.')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>

                <div className="about-two-cols">
                  <FieldGroup label={tr('القيم (عربي)')}>
                    <QuillEditor
                      value={form.valuesAr}
                      onChange={(html) => patchForm({ valuesAr: html })}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('القيم (إنجليزي)')}>
                    <QuillEditor
                      value={form.valuesEn}
                      onChange={(html) => patchForm({ valuesEn: html })}
                    />
                  </FieldGroup>
                </div>

                <div className="about-two-cols">
                  <FieldGroup label={tr('وصف القيم (عربي)')}>
                    <TextField
                      value={form.valuesDescriptionAr}
                      onChange={(value) => patchForm({ valuesDescriptionAr: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('وصف القيم (إنجليزي)')}>
                    <TextField
                      value={form.valuesDescriptionEn}
                      onChange={(value) => patchForm({ valuesDescriptionEn: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>

                {BANNER_GROUPS.map((group) => {
                  const list = form[group.key];
                  return (
                    <div className="about-banner-group" key={group.key}>
                      <div className="about-banner-grid">
                        {list.map((banner, index) => (
                          <div className="about-banner-card" key={`${group.key}-${banner.id ?? `new-${index}`}`}>
                            <div className="about-banner-card-head">
                              <span className="about-banner-title">{tr(group.title)}</span>
                              {list.length > group.min ? (
                                <button
                                  type="button"
                                  className="about-banner-row-remove"
                                  title={tr('حذف')}
                                  aria-label={tr('حذف')}
                                  onClick={() => removeBannerRow(group.key, index, group.min)}
                                >
                                  <TrashOutlineIcon />
                                </button>
                              ) : null}
                            </div>
                            <div className="about-banner-inner">
                              <div className="about-banner-upload">
                                <ImagePicker
                                  variant="compact"
                                  label={group.title}
                                  value={banner.image ?? ''}
                                  onPick={(file) => pickBannerFile(group.key, index, file)}
                                  onRemove={() => removeBannerImage(group.key, index)}
                                />
                              </div>
                              <div className="about-banner-inputs">
                                <FieldGroup label={tr('الوصف (عربي)')}>
                                  <TextField
                                    value={banner.descAr}
                                    onChange={(value) => patchBanner(group.key, index, { descAr: value })}
                                    placeholder={tr('نظام نقاط بيع متكامل')}
                                  />
                                </FieldGroup>
                                <FieldGroup label={tr('الوصف (إنجليزي)')}>
                                  <TextField
                                    value={banner.descEn}
                                    onChange={(value) => patchBanner(group.key, index, { descEn: value })}
                                    placeholder={tr('نظام نقاط بيع متكامل')}
                                    dir="ltr"
                                  />
                                </FieldGroup>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      {list.length < MAX_BANNERS ? (
                        <button
                          type="button"
                          className="about-banner-add-btn"
                          onClick={() => addBanner(group.key)}
                        >
                          {'+ '}
                          {tr(group.title)}{' '}
                          <span className="about-banner-add-count">
                            ({list.length}/{MAX_BANNERS})
                          </span>
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="about-section-block">
                <h3 className="about-sub-heading">{tr('قيمنا الأساسية')}</h3>
                <div className="about-two-cols">
                  <FieldGroup label={tr('الاسم (عربي)')}>
                    <TextField
                      value={form.coreValues.titleAr}
                      onChange={(value) => patchCore({ titleAr: value })}
                      placeholder={tr('من نحن')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('الاسم (إنجليزي)')}>
                    <TextField
                      value={form.coreValues.titleEn}
                      onChange={(value) => patchCore({ titleEn: value })}
                      placeholder={tr('من نحن')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>
                <div className="about-two-cols">
                  <FieldGroup label={tr('الوصف (عربي)')}>
                    <TextField
                      value={form.coreValues.descriptionAr}
                      onChange={(value) => patchCore({ descriptionAr: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('الوصف (إنجليزي)')}>
                    <TextField
                      value={form.coreValues.descriptionEn}
                      onChange={(value) => patchCore({ descriptionEn: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>
              </div>

              <div className="about-section-block">
                <div className="about-section-header-row">
                  <h3 className="about-sub-heading mb-0">{tr('بطاقات القسم')}</h3>
                  <button type="button" className="about-action-pill-btn" onClick={addCard}>
                    <PlusIcon />
                    <span>{tr('إضافة')}</span>
                  </button>
                </div>
                {form.coreValues.cards.map((card, index) => (
                  <div className="about-card-box" key={card.id ?? `card-${index}`}>
                    <div className="d-flex justify-space-between align-center mb-2">
                      <span className="text-caption font-weight-bold">#{index + 1}</span>
                      <button
                        type="button"
                        className="about-remove-row-btn"
                        aria-label={tr('حذف')}
                        onClick={() => removeCard(index)}
                      >
                        <TrashOutlineIcon size={18} />
                      </button>
                    </div>
                    <div className="about-two-cols">
                      <FieldGroup label={tr('العنوان (عربي)')}>
                        <TextField
                          value={card.titleAr}
                          onChange={(value) => patchCard(index, { titleAr: value })}
                          placeholder={tr('من نحن')}
                        />
                      </FieldGroup>
                      <FieldGroup label={tr('العنوان (إنجليزي)')}>
                        <TextField
                          value={card.titleEn}
                          onChange={(value) => patchCard(index, { titleEn: value })}
                          placeholder={tr('من نحن')}
                          dir="ltr"
                        />
                      </FieldGroup>
                    </div>
                    <div className="about-two-cols">
                      <FieldGroup label={tr('الوصف (عربي)')}>
                        <TextField
                          value={card.descriptionAr}
                          onChange={(value) => patchCard(index, { descriptionAr: value })}
                          placeholder={tr('نظام نقاط بيع متكامل')}
                        />
                      </FieldGroup>
                      <FieldGroup label={tr('الوصف (إنجليزي)')}>
                        <TextField
                          value={card.descriptionEn}
                          onChange={(value) => patchCard(index, { descriptionEn: value })}
                          placeholder={tr('نظام نقاط بيع متكامل')}
                          dir="ltr"
                        />
                      </FieldGroup>
                    </div>
                    <div className="about-two-cols">
                      <FieldGroup label={tr('مفتاح الأيقونة')}>
                        <TextField
                          value={card.iconKey}
                          onChange={(value) => patchCard(index, { iconKey: value })}
                          placeholder={tr('نظام نقاط بيع متكامل')}
                        />
                      </FieldGroup>
                      <div className="about-field-group d-none d-md-block" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="about-section-block">
                <h3 className="about-sub-heading">{tr('كلمة الرئيس التنفيذي')}</h3>
                <div className="about-field-group">
                  <label className="about-field-label">{tr('الصورة')}</label>
                  <ImagePicker
                    variant="cover"
                    value={ceoSource}
                    onPick={(file) => {
                      setCeoFile(file);
                      setCeoPreview(URL.createObjectURL(file));
                      setCeoRemoved(false);
                    }}
                    onRemove={() => {
                      setCeoFile(null);
                      setCeoPreview('');
                      setCeoRemoved(true);
                    }}
                  />
                </div>
                <div className="about-two-cols">
                  <FieldGroup label={tr('الاسم (عربي)')}>
                    <TextField
                      value={form.ceoNameAr}
                      onChange={(value) => patchForm({ ceoNameAr: value })}
                      placeholder={tr('من نحن')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('الاسم (إنجليزي)')}>
                    <TextField
                      value={form.ceoNameEn}
                      onChange={(value) => patchForm({ ceoNameEn: value })}
                      placeholder={tr('من نحن')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>
                <div className="about-two-cols">
                  <FieldGroup label={tr('المسمي (عربي)')}>
                    <TextField
                      value={form.ceoTitleAr}
                      onChange={(value) => patchForm({ ceoTitleAr: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('المسمي (إنجليزي)')}>
                    <TextField
                      value={form.ceoTitleEn}
                      onChange={(value) => patchForm({ ceoTitleEn: value })}
                      placeholder={tr('نظام نقاط بيع متكامل')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>
                <div className="about-two-cols">
                  <FieldGroup label={tr('الرسالة (عربي)')}>
                    <TextAreaField
                      value={form.ceoMessageAr}
                      onChange={(value) => patchForm({ ceoMessageAr: value })}
                      placeholder={tr('نحن شركة 7ل، رواد في تقديم حلول نقاط البيع الذكية.')}
                    />
                  </FieldGroup>
                  <FieldGroup label={tr('الرسالة (إنجليزي)')}>
                    <TextAreaField
                      value={form.ceoMessageEn}
                      onChange={(value) => patchForm({ ceoMessageEn: value })}
                      placeholder={tr('نحن شركة 7ل، رواد في تقديم حلول نقاط البيع الذكية.')}
                      dir="ltr"
                    />
                  </FieldGroup>
                </div>
              </div>

              <div className="about-section-block">
                <div className="about-section-header-row">
                  <h3 className="about-sub-heading mb-0">{tr('محطات الشركة')}</h3>
                  <button
                    type="button"
                    className="about-action-pill-btn"
                    onClick={() => {
                      setMilestoneToEdit(null);
                      setMilestoneDialogOpen(true);
                    }}
                  >
                    <PlusIcon />
                    <span>{tr('إضافة')}</span>
                  </button>
                </div>
                <div className="about-table-container">
                  <table className="about-standard-table">
                    <thead>
                      <tr>
                        <th style={{ width: 120 }}>{tr('الصورة')}</th>
                        <th style={{ width: 400 }}>{tr('العنوان')}</th>
                        <th style={{ width: 160 }}>{tr('سنة')}</th>
                        <th style={{ width: 160 }}>{tr('الترتيب')}</th>
                        <th className="text-center" style={{ width: 100 }}>
                          {tr('الاجراءات')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {form.milestones.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center py-4 text-medium-emphasis">
                            {tr('لا يوجد بيانات')}
                          </td>
                        </tr>
                      ) : null}
                      {form.milestones.map((milestone) => (
                        <tr key={milestone.id}>
                          <td>
                            <div className="about-thumb-box">
                              {milestone.image ? (
                                <img src={milestone.image} alt="milestone" className="about-table-thumb" />
                              ) : (
                                <ThumbPlaceholderIcon />
                              )}
                            </div>
                          </td>
                          <td>
                            <span className="about-cell-title">{milestone.titleAr}</span>
                          </td>
                          <td>
                            <span className="about-cell-text">{milestone.year || '-'}</span>
                          </td>
                          <td>
                            <span className="about-cell-text">{milestone.order}</span>
                          </td>
                          <td className="text-center">
                            <div className="table-actions">
                              <button
                                type="button"
                                className="table-actions__btn table-actions__btn--edit"
                                aria-label={tr('تعديل')}
                                onClick={() => {
                                  setMilestoneToEdit(milestone);
                                  setMilestoneDialogOpen(true);
                                }}
                              >
                                <EditIcon />
                              </button>
                              <button
                                type="button"
                                className="table-actions__btn table-actions__btn--delete"
                                aria-label={tr('حذف')}
                                onClick={() =>
                                  setDeleteTarget({
                                    type: 'milestone',
                                    slug: milestone.slug,
                                    label: milestone.titleAr,
                                  })
                                }
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="about-section-block">
                <div className="about-section-header-row">
                  <h3 className="about-sub-heading mb-0">{tr('أعضاء الفريق')}</h3>
                  <button
                    type="button"
                    className="about-action-pill-btn"
                    onClick={() => {
                      setMemberToEdit(null);
                      setTeamDialogOpen(true);
                    }}
                  >
                    <PlusIcon />
                    <span>{tr('إضافة')}</span>
                  </button>
                </div>
                <div className="about-table-container">
                  <table className="about-standard-table">
                    <thead>
                      <tr>
                        <th style={{ width: 250 }}>{tr('العنوان بالعربي')}</th>
                        <th style={{ width: 350 }}>{tr('المنصب (عربي)')}</th>
                        <th style={{ width: 160 }}>{tr('الترتيب')}</th>
                        <th style={{ width: 180 }}>{tr('عرض في الويب')}</th>
                        <th className="text-center" style={{ width: 100 }}>
                          {tr('الاجراءات')}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {form.teamMembers.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center py-4 text-medium-emphasis">
                            {tr('لا يوجد بيانات')}
                          </td>
                        </tr>
                      ) : null}
                      {form.teamMembers.map((member) => (
                        <tr key={member.id}>
                          <td>
                            <span className="about-cell-title">{member.titleAr}</span>
                          </td>
                          <td>
                            <span className="about-cell-text">{member.roleAr || '-'}</span>
                          </td>
                          <td>
                            <span className="about-cell-text">{member.order}</span>
                          </td>
                          <td>
                            <span
                              className={`about-status-badge ${
                                member.showOnWebsite
                                  ? 'about-status-badge--active'
                                  : 'about-status-badge--inactive'
                              }`}
                            >
                              <span className="about-status-dot" />
                              <span>{member.showOnWebsite ? tr('نشط') : tr('غير نشط')}</span>
                            </span>
                          </td>
                          <td className="text-center">
                            <div className="table-actions">
                              <button
                                type="button"
                                className="table-actions__btn table-actions__btn--edit"
                                aria-label={tr('تعديل')}
                                onClick={() => {
                                  setMemberToEdit(member);
                                  setTeamDialogOpen(true);
                                }}
                              >
                                <EditIcon />
                              </button>
                              <button
                                type="button"
                                className="table-actions__btn table-actions__btn--delete"
                                aria-label={tr('حذف')}
                                onClick={() =>
                                  setDeleteTarget({
                                    type: 'team',
                                    slug: member.slug,
                                    label: member.titleAr,
                                  })
                                }
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="about-footer-actions">
                <button
                  type="button"
                  className="about-footer-btn about-footer-btn--cancel"
                  onClick={() => refetch()}
                >
                  {tr('الغاء')}
                </button>
                <button
                  type="submit"
                  className="about-footer-btn about-footer-btn--save"
                  disabled={saveMutation.isPending}
                >
                  {saveMutation.isPending ? <span className="ds-spinner" aria-hidden="true" /> : null}
                  <span>{tr('حفظ')}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <MilestoneDialog
        isOpen={milestoneDialogOpen}
        onClose={() => setMilestoneDialogOpen(false)}
        milestone={milestoneToEdit}
        onSubmit={handleMilestoneSubmit}
        isLoading={addMilestone.isPending || updateMilestone.isPending}
      />

      <TeamMemberDialog
        isOpen={teamDialogOpen}
        onClose={() => setTeamDialogOpen(false)}
        member={memberToEdit}
        onSubmit={handleTeamSubmit}
        isLoading={addTeamMember.isPending || updateTeamMember.isPending}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        itemLabel={deleteTarget?.label}
        onConfirm={handleDelete}
        isLoading={deleteMilestone.isPending || deleteTeamMember.isPending}
        icon={<AlertIcon />}
      />
    </section>
  );
};
