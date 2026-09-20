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
  onSaveAllVisible?: (outfits: Outfit[]) => void;
  onCustomize: (outfit: Outfit) => void;
  onTryAnother: (outfit: Outfit) => void;
  onCompleteMyLook: (productId: string) => void;
  onGenerateMore?: () => Promise<void>;
  onOpenOutfitBuilder?: () => void;
  onOpenStoreOutfits?: () => void;
  onOpenVisualStyler?: (outfit: Outfit) => void;
  onOpenChat?: (outfit: Outfit) => void;
  isGeneratingMore?: boolean;
  onPreferencesChange?: (prefs: Partial<UserPreferences>) => void;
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
  onPreferencesChange,
  onQuestionnaireSubmit,
  isGeneratingOutfits,
  outfits,
  savedOutfits,
  onSaveToggle,
  onSaveAllVisible,
  onCustomize,
  onTryAnother,
  onCompleteMyLook,
  onGenerateMore,
  onOpenOutfitBuilder,
  onOpenStoreOutfits,
  onOpenVisualStyler,
  onOpenChat,
  isGeneratingMore = false,
  budgetNotice,
  targetBudget,
}) => {
  return (
    <>
      {flowStep === 'hero' && (
        <>
          <HeroSection onGetStarted={() => setFlowStep('upload')} />
          <div id="upload-section" className="py-16 bg-slate-950/40 border-t border-white/10 backdrop-blur-xl">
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
            onPreferencesChange={onPreferencesChange}
          />
        </div>
      )}

      {flowStep === 'questionnaire' && (
        <div className="py-12 px-4 sm:px-6">
          <StyleQuestionnaire
            initialGender={currentPreferences.gender}
            initialFit={currentPreferences.fit}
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
          onSaveAllVisible={onSaveAllVisible}
          onCustomize={onCustomize}
          onTryAnother={onTryAnother}
          onCompleteMyLook={onCompleteMyLook}
          onRestartPreferences={() => setFlowStep('questionnaire')}
          onGenerateMore={onGenerateMore}
          onOpenOutfitBuilder={onOpenOutfitBuilder}
          onOpenStoreOutfits={onOpenStoreOutfits}
          onOpenVisualStyler={onOpenVisualStyler}
          onOpenChat={onOpenChat}
          isGeneratingMore={isGeneratingMore}
          budgetNotice={budgetNotice}
          targetBudget={targetBudget}
        />
      )}
    </>
  );
};
