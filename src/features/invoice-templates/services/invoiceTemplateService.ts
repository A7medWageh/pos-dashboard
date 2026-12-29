import { requestEnvelope } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { ApiError } from '@/services/api/types';
import { InvoiceTemplate, InvoiceTemplatesData } from '../types/invoiceTemplate.types';

const MULTIPART_CONFIG = { headers: { 'Content-Type': 'multipart/form-data' } };

interface RawInvoiceTemplate {
  id?: number | string;
  name?: number | string | null;
  image?: string | null;
  is_default?: boolean | number | string | null;
}

interface TemplateListBody {
  templates?: RawInvoiceTemplate[];
}

interface ActiveTemplateBody {
  sales_invoice_template?: string | number | null;
}

const toBool = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') return value === '1' || value.toLowerCase() === 'true';
  return false;
};

const toTemplate = (raw: RawInvoiceTemplate, index: number): InvoiceTemplate => ({
  id: raw.id !== undefined && raw.id !== null ? String(raw.id) : String(index + 1),
  name: raw.name !== undefined && raw.name !== null ? String(raw.name) : '',
  image: raw.image || null,
  isDefault: toBool(raw.is_default),
});

export const invoiceTemplateService = {
  async getTemplates(): Promise<InvoiceTemplatesData> {
    const [listEnvelope, activeEnvelope] = await Promise.all([
      requestEnvelope<TemplateListBody>({
        url: API_ENDPOINTS.INVOICE_TEMPLATES.LIST,
        method: 'GET',
      }),
      requestEnvelope<ActiveTemplateBody>({
        url: API_ENDPOINTS.INVOICE_TEMPLATES.ACTIVE,
        method: 'GET',
      }),
    ]);

    const rawTemplates = listEnvelope.body?.templates;
    return {
      templates: Array.isArray(rawTemplates) ? rawTemplates.map(toTemplate) : [],
      activeName: String(activeEnvelope.body?.sales_invoice_template ?? ''),
    };
  },

  async setDefaultTemplate(name: string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.INVOICE_TEMPLATES.ACTIVE,
      method: 'POST',
      data: { default_invoice_template: name },
    });
    return envelope.message;
  },

  async uploadPreviews(files: File[], templateNumbers: (string | undefined)[]): Promise<string> {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`images[${index}]`, file);
      const number = templateNumbers[index];
      if (number !== undefined && number !== null && number !== '') {
        formData.append(`template_numbers[${index}]`, number);
      }
    });
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.INVOICE_TEMPLATES.PREVIEWS,
      method: 'POST',
      data: formData,
      ...MULTIPART_CONFIG,
    });
    return envelope.message;
  },

  async deletePreview(id: string): Promise<string> {
    const envelope = await requestEnvelope<unknown>({
      url: API_ENDPOINTS.INVOICE_TEMPLATES.PREVIEW(id),
      method: 'DELETE',
    });
    return envelope.message;
  },
};

/** Laravel 422 image errors only, keyed by field (images, images.0, ...). */
export const extractImageErrors = (err: unknown): Record<string, string> => {
  const errors = (err as ApiError | undefined)?.errors;
  if (!errors || typeof errors !== 'object') return {};
  const result: Record<string, string> = {};
  for (const [field, value] of Object.entries(errors)) {
    if (field === 'images' || field.startsWith('images.')) {
      result[field] = Array.isArray(value) ? value[0] ?? '' : String(value);
    }
  }
  return result;
};

export const firstImageError = (errors: Record<string, string>): string | undefined => {
  if (errors.images) return errors.images;
  const key = Object.keys(errors).find((field) => field.startsWith('images.'));
  return key ? errors[key] : undefined;
};

export const isValidationError = (err: unknown): boolean =>
  (err as ApiError | undefined)?.statusCode === 422;
