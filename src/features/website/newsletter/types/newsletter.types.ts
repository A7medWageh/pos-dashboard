export interface NewsletterSubscriber {
  id: string;
  email: string;
  isActive: boolean;
  createdAt: string;
}

export interface NewsletterPageData {
  items: NewsletterSubscriber[];
  currentPage: number;
  lastPage: number;
  total: number;
}
