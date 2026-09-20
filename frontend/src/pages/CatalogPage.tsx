import React from 'react';
import { CatalogViewer } from '../components/CatalogViewer';

interface CatalogPageProps {
  onCompleteLook: (productId: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ onCompleteLook }) => {
  return (
    <div className="py-6">
      <CatalogViewer onCompleteLook={onCompleteLook} />
    </div>
  );
};
