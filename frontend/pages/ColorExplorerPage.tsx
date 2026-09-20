import React from 'react';
import type { ColorPalette } from '../types';
import { ColorExplorer } from '../components/ColorExplorer';

interface ColorExplorerPageProps {
  palette?: ColorPalette | null;
  onSelectColor: (colorName: string) => void;
}

export const ColorExplorerPage: React.FC<ColorExplorerPageProps> = ({ palette, onSelectColor }) => {
  return (
    <div className="py-6">
      <ColorExplorer palette={palette} onSelectColor={onSelectColor} />
    </div>
  );
};
