import React from 'react';
import type { Outfit, PhotoAnalysis, UserPreferences } from '../types';
import { HeroSection } from '../components/HeroSection';
import { PhotoUpload } from '../components/PhotoUpload';
import { AnalysisCard } from '../components/AnalysisCard';
import { StyleQuestionnaire } from '../components/StyleQuestionnaire';
import { RecommendationDashboard } from '../components/RecommendationDashboard';

interface StudioPageProps {
  flowStep: 'hero' | 'upload' | 'analysis' | 'questionnaire' | 'dashboard';
  setFlowStep: (step: 'hero' | 'upload' | 'analysis' | 'questionnaire' | 'dashboard') => void;
  onPhotoSelected: (file: File) => void;
  isAnalyzingPhoto: boolean;
  photoAnalysis: PhotoAnalysis | null;
  onGenderChange: (newGender: 'men' | 'women' | 'unisex') => void;
  currentPreferences: UserPreferences;
  onQuestionnaireSubmit: (preferences: UserPreferences) => void;
  isGeneratingOutfits: boolean;
  outfits: Outfit[];
  savedOutfits: Outfit[];
  onSaveToggle: (outfit: Outfit) => void;
  onCustomize: (outfit: Outfit) => void;
  onTryAnother: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
  budgetNotice: string | null;
  targetBudget: number;
}

export const StudioPage: React.FC<StudioPageProps> = ({
  flowStep,
  setFlowStep,
  onPhotoSelected,
  isAnalyzingPhoto,
  photoAnalysis,
  onGenderChange,
  currentPreferences,
  onQuestionnaireSubmit,
  isGeneratingOutfits,
  outfits,
  savedOutfits,
  onSaveToggle,
  onCustomize,
  onTryAnother,
  onCompleteMyLook,
  budgetNotice,
  targetBudget,
}) => {
  return (
    <>
      {flowStep === 'hero' && (
        <>
          <HeroSection onGetStarted={() => setFlowStep('upload')} />
          <div id="upload-section" className="py-12 bg-white/50 border-t border-[#EBE7E0]">
            <PhotoUpload onPhotoSelected={onPhotoSelected} isAnalyzing={isAnalyzingPhoto} />
          </div>
        </>
      )}

      {flowStep === 'upload' && (
        <div className="py-12 px-4 sm:px-6">
          <PhotoUpload onPhotoSelected={onPhotoSelected} isAnalyzing={isAnalyzingPhoto} />
        </div>
      )}

      {flowStep === 'analysis' && photoAnalysis && (
        <div className="py-12 px-4 sm:px-6">
          <AnalysisCard
            analysis={photoAnalysis}
            onGenderChange={onGenderChange}
            onProceed={() => setFlowStep('questionnaire')}
          />
        </div>
      )}

      {flowStep === 'questionnaire' && (
        <div className="py-12 px-4 sm:px-6">
          <StyleQuestionnaire
            initialGender={currentPreferences.gender}
            onSubmit={onQuestionnaireSubmit}
            isLoading={isGeneratingOutfits}
          />
        </div>
      )}

      {flowStep === 'dashboard' && (
        <RecommendationDashboard
          outfits={outfits}
          savedOutfits={savedOutfits}
          onSaveToggle={onSaveToggle}
          onCustomize={onCustomize}
          onTryAnother={onTryAnother}
          onCompleteMyLook={onCompleteMyLook}
          onRestartPreferences={() => setFlowStep('questionnaire')}
          budgetNotice={budgetNotice}
          targetBudget={targetBudget}
        />
      )}
    </>
  );
};
