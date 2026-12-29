export interface InvoiceTemplate {
  id: string;
  name: string;
  image: string | null;
  isDefault: boolean;
}

export interface InvoiceTemplatesData {
  templates: InvoiceTemplate[];
  activeName: string;
}

export interface InvoiceTemplateUploadItem {
  file: File;
  preview: string;
  templateNumber: string;
}
