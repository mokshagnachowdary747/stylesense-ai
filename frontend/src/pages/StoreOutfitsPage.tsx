import React from 'react';
import { StoreOutfitsViewer } from '../components/StoreOutfitsViewer';
import type { Outfit } from '../types';

interface StoreOutfitsPageProps {
  onSaveToggle: (outfit: Outfit) => void;
  savedOutfits: Outfit[];
  onCustomize: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
}

export const StoreOutfitsPage: React.FC<StoreOutfitsPageProps> = ({
  onSaveToggle,
  savedOutfits,
  onCustomize,
  onCompleteMyLook,
}) => {
  return (
    <div className="py-4">
      <StoreOutfitsViewer
        onSaveToggle={onSaveToggle}
        savedOutfits={savedOutfits}
        onCustomize={onCustomize}
        onCompleteMyLook={onCompleteMyLook}
      />
    </div>
  );
};
