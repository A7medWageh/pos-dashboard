import React from 'react';
import { MdiIcon } from '@/components/ui/MdiIcon';

export const Footer: React.FC = () => (
  <footer className="layout-footer">
    <div className="footer-content-container">
      <div className="app-footer">
        <span className="d-flex align-center">
          © {new Date().getFullYear()} 7LPOS
          <MdiIcon icon="heart-outline" size={20} className="footer-heart" />
        </span>
      </div>
    </div>
  </footer>
);
