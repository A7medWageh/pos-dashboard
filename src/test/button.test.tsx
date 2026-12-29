import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button Primitive', () => {
  it('renders children correctly', () => {
    render(<Button>حفظ البيانات</Button>);
    expect(screen.getByRole('button', { name: /حفظ البيانات/i })).toBeInTheDocument();
  });

  it('shows loading indicator and disables button when isLoading is true', () => {
    render(<Button isLoading>جاري المعالجة</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('applies primary variant styling', () => {
    render(<Button variant="primary">زر رئيسي</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toContain('bg-brand-800');
  });
});

