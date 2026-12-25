import React, { useState } from 'react';
import type { Outfit, PhotoAnalysis, UserPreferences } from './types';
import { analyzePhotoApi, getRecommendationsApi, customizeOutfitApi } from './services/api';
import { useSavedLooks } from './hooks/useSavedLooks';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StudioPage } from './pages/StudioPage';
import { ColorExplorerPage } from './pages/ColorExplorerPage';
import { CatalogPage } from './pages/CatalogPage';
import { StoreOutfitsPage } from './pages/StoreOutfitsPage';
import { OutfitCustomizerModal } from './components/OutfitCustomizerModal';
import { CompleteMyLookModal } from './components/CompleteMyLookModal';
import { SavedLooksDrawer } from './components/SavedLooksDrawer';
import { VisualStylerModal } from './components/VisualStylerModal';
import { AiStylistChatDrawer } from './components/AiStylistChatDrawer';
import { OutfitBuilderModal } from './components/OutfitBuilderModal';
import { AlertCircle, Wand2, Bot, Sparkles } from 'lucide-react';

export function App() {
  const [currentView, setCurrentView] = useState<'studio' | 'color_explorer' | 'complete_look' | 'catalog' | 'store_outfits'>('studio');
  const [flowStep, setFlowStep] = useState<'hero' | 'upload' | 'analysis' | 'questionnaire' | 'dashboard'>('hero');
  
  const [photoAnalysis, setPhotoAnalysis] = useState<PhotoAnalysis | null>(null);
  const [isAnalyzingPhoto, setIsAnalyzingPhoto] = useState<boolean>(false);
  const [isGeneratingOutfits, setIsGeneratingOutfits] = useState<boolean>(false);
  const [isGeneratingMore, setIsGeneratingMore] = useState<boolean>(false);
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [budgetNotice, setBudgetNotice] = useState<string | null>(null);
  const [targetBudget, setTargetBudget] = useState<number>(5000);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [currentPreferences, setCurrentPreferences] = useState<UserPreferences>({
    gender: 'men',
    age: 24,
    age_group: 'young_adult',
    styles: ['Casual', 'Minimalist'],
    occasion: 'Daily Wear',
    budget: 5000,
    fit: 'Regular',
    season: 'All-Season',
    preferred_colors: [],
    avoided_colors: [],
  });

  const { savedOutfits, toggleSave, removeLook, clearAll } = useSavedLooks();

  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [activeCustomizingOutfit, setActiveCustomizingOutfit] = useState<Outfit | null>(null);
  const [completeLookOpen, setCompleteLookOpen] = useState(false);
  const [completeLookInitialId, setCompleteLookInitialId] = useState<string | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);

  // Flagship Feature States
  const [visualStylerOpen, setVisualStylerOpen] = useState(false);
  const [activeStylerOutfit, setActiveStylerOutfit] = useState<Outfit | null>(null);
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [activeChatOutfit, setActiveChatOutfit] = useState<Outfit | null>(null);


  const handlePhotoSelected = async (file: File) => {
    setErrorMessage(null);
    setIsAnalyzingPhoto(true);
    try {
      const analysis = await analyzePhotoApi(file);
      setPhotoAnalysis(analysis);
      setCurrentPreferences((prev) => ({
        ...prev,
        gender: analysis.gender_presentation || prev.gender,
      }));
      setFlowStep('analysis');
    } catch (err: any) {
      setErrorMessage(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzingPhoto(false);
    }
  };

  const handleGenderChange = (newGender: 'men' | 'women' | 'unisex') => {
    if (photoAnalysis) {
      setPhotoAnalysis({
        ...photoAnalysis,
        gender_presentation: newGender,
        gender_label:
          newGender === 'men'
            ? "Men's Styling Focus"
            : newGender === 'women'
            ? "Women's Styling Focus"
            : "Unisex Styling Focus",
      });
    }
    setCurrentPreferences((prev) => ({
      ...prev,
      gender: newGender,
    }));
  };

  const handleQuestionnaireSubmit = async (preferences: UserPreferences) => {
    setErrorMessage(null);
    setIsGeneratingOutfits(true);
    setCurrentPreferences(preferences);
    setTargetBudget(preferences.budget);

    try {
      const res = await getRecommendationsApi(preferences, photoAnalysis);
      setOutfits(res.outfits);
      setBudgetNotice(res.budget_notice || null);
      setFlowStep('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setErrorMessage(err.message || 'Could not generate recommendations. Please try again.');
    } finally {
      setIsGeneratingOutfits(false);
    }
  };

  const handleOpenCustomizer = (outfit: Outfit) => {
    setActiveCustomizingOutfit(outfit);
    setCustomizerOpen(true);
  };

  const handleApplyCustomAction = async (outfit: Outfit, action: string, options?: any) => {
    const updated = await customizeOutfitApi(outfit, action, options);
    setActiveCustomizingOutfit(updated);
    setOutfits((prev) => prev.map((o) => (o.id === outfit.id ? updated : o)));
    if (activeStylerOutfit?.id === outfit.id) {
      setActiveStylerOutfit(updated);
    }
    if (activeChatOutfit?.id === outfit.id) {
      setActiveChatOutfit(updated);
    }
  };

  const handleTryVariation = async (outfit: Outfit) => {
    try {
      const updated = await customizeOutfitApi(outfit, 'change_top');
      setOutfits((prev) => prev.map((o) => (o.id === outfit.id ? updated : o)));
      if (activeStylerOutfit?.id === outfit.id) {
        setActiveStylerOutfit(updated);
      }
      if (activeChatOutfit?.id === outfit.id) {
        setActiveChatOutfit(updated);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenCompleteLook = (productId: string) => {
    setCompleteLookInitialId(productId);
    setCompleteLookOpen(true);
  };

  const handleSelectColorFromExplorer = async (colorName: string) => {
    setCurrentView('studio');
    const updatedPreferences: UserPreferences = {
      ...currentPreferences,
      preferred_colors: [colorName, ...currentPreferences.preferred_colors.filter((c) => c !== colorName)],
    };
    handleQuestionnaireSubmit(updatedPreferences);
  };

  const handleOpenVisualStyler = (outfit: Outfit) => {
    setActiveStylerOutfit(outfit);
    setVisualStylerOpen(true);
  };

  const handleOpenChat = (outfit: Outfit) => {
    setActiveChatOutfit(outfit);
    setChatDrawerOpen(true);
  };

  const handleApplyFromChatOrStyler = (updated: Outfit) => {
    setOutfits((prev) => {
      const exists = prev.some((o) => o.id === updated.id);
      if (exists) {
        return prev.map((o) => (o.id === updated.id ? updated : o));
      }
      return [updated, ...prev];
    });
    if (activeStylerOutfit?.id === updated.id || !activeStylerOutfit) {
      setActiveStylerOutfit(updated);
    }
    if (activeChatOutfit?.id === updated.id || !activeChatOutfit) {
      setActiveChatOutfit(updated);
    }
    setActiveCustomizingOutfit(updated);
  };

  const handleGenerateMore = async () => {
    setIsGeneratingMore(true);
    try {
      const existingIds = outfits.flatMap((o) => [
        o.top?.id,
        o.bottom?.id,
        o.shoes?.id,
        o.accessory?.id
      ]).filter(Boolean) as string[];

      const res = await getRecommendationsApi(
        currentPreferences,
        photoAnalysis,
        8,
        outfits.length,
        undefined,
        undefined,
        true,
        existingIds
      );
      if (res.outfits && res.outfits.length > 0) {
        setOutfits((prev) => [...prev, ...res.outfits]);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Could not generate more outfits.');
    } finally {
      setIsGeneratingMore(false);
    }
  };

  const handleOutfitCreated = (newOutfit: Outfit) => {
    setOutfits((prev) => [newOutfit, ...prev]);
  };

  const handleSaveAllVisible = (visibleOutfits: Outfit[]) => {
    visibleOutfits.forEach((o) => {
      if (!savedOutfits.some((s) => s.id === o.id || s.name === o.name)) {
        toggleSave(o);
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090E] text-[#F8FAFC] selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Background Ambient Glow Accents */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[400px] bg-cyan-500/[0.04] rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-1/3 right-10 w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="fixed bottom-10 left-1/3 w-[600px] h-[350px] bg-blue-600/[0.03] rounded-full blur-[150px] pointer-events-none -z-10" />

      <Navbar
        savedCount={savedOutfits.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currentView={currentView}
      />

      {errorMessage && (
        <div className="max-w-7xl mx-auto px-4 mt-4 w-full z-10">
          <div className="p-4 rounded-2xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center justify-between backdrop-blur-md shadow-[0_0_20px_rgba(239,68,68,0.2)]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-xs font-semibold text-red-400 hover:text-red-200 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {currentView === 'studio' && (
          <StudioPage
            flowStep={flowStep}
            setFlowStep={setFlowStep}
            onPhotoSelected={handlePhotoSelected}
            isAnalyzingPhoto={isAnalyzingPhoto}
            photoAnalysis={photoAnalysis}
            onGenderChange={handleGenderChange}
            currentPreferences={currentPreferences}
            onPreferencesChange={(prefs) => setCurrentPreferences((p) => ({ ...p, ...prefs }))}
            onQuestionnaireSubmit={handleQuestionnaireSubmit}
            isGeneratingOutfits={isGeneratingOutfits}
            outfits={outfits}
            savedOutfits={savedOutfits}
            onSaveToggle={toggleSave}
            onSaveAllVisible={handleSaveAllVisible}
            onCustomize={handleOpenCustomizer}
            onTryAnother={handleTryVariation}
            onCompleteMyLook={handleOpenCompleteLook}
            onGenerateMore={handleGenerateMore}
            onOpenOutfitBuilder={() => setBuilderOpen(true)}
            onOpenStoreOutfits={() => setCurrentView('store_outfits')}
            onOpenVisualStyler={handleOpenVisualStyler}
            onOpenChat={handleOpenChat}
            isGeneratingMore={isGeneratingMore}
            budgetNotice={budgetNotice}
            targetBudget={targetBudget}
          />
        )}

        {currentView === 'color_explorer' && (
          <ColorExplorerPage
            palette={photoAnalysis?.color_palette}
            onSelectColor={handleSelectColorFromExplorer}
          />
        )}

        {(currentView === 'complete_look' || currentView === 'catalog') && (
          <CatalogPage onCompleteLook={handleOpenCompleteLook} />
        )}

        {currentView === 'store_outfits' && (
          <StoreOutfitsPage
            onSaveToggle={toggleSave}
            savedOutfits={savedOutfits}
            onCustomize={handleOpenCustomizer}
            onCompleteMyLook={handleOpenCompleteLook}
          />
        )}
      </main>

      <OutfitCustomizerModal
        outfit={activeCustomizingOutfit}
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        onApplyAction={handleApplyCustomAction}
      />

      <OutfitBuilderModal
        isOpen={builderOpen}
        onClose={() => setBuilderOpen(false)}
        onOutfitCreated={handleOutfitCreated}
        gender={currentPreferences.gender}
      />

      <CompleteMyLookModal
        initialProductId={completeLookInitialId}
        isOpen={completeLookOpen}
        onClose={() => setCompleteLookOpen(false)}
        onSaveOutfit={toggleSave}
        savedOutfits={savedOutfits}
      />

      <SavedLooksDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedOutfits={savedOutfits}
        onRemove={removeLook}
        onClearAll={clearAll}
        onCustomize={handleOpenCustomizer}
      />

      {/* Flagship Visual Styler Modal */}
      <VisualStylerModal
        outfit={activeStylerOutfit || outfits[0] || null}
        isOpen={visualStylerOpen}
        onClose={() => setVisualStylerOpen(false)}
        onSaveToggle={toggleSave}
        isSaved={Boolean(activeStylerOutfit && savedOutfits.some((s) => s.id === activeStylerOutfit.id))}
        onOpenChatWithOutfit={(outfit) => {
          setActiveChatOutfit(outfit);
          setChatDrawerOpen(true);
        }}
        onOutfitUpdated={handleApplyFromChatOrStyler}
      />

      {/* Flagship AI Stylist Chat Drawer */}
      <AiStylistChatDrawer
        isOpen={chatDrawerOpen}
        onClose={() => setChatDrawerOpen(false)}
        activeOutfit={activeChatOutfit || outfits[0] || null}
        onApplyOutfit={handleApplyFromChatOrStyler}
        onOpenVisualStyler={(outfit) => {
          setActiveStylerOutfit(outfit);
          setVisualStylerOpen(true);
        }}
      />



      {/* Floating AI Stylist HUD Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-auto">
        {outfits.length > 0 && (
          <>


            <button
              onClick={() => handleOpenVisualStyler(outfits[0])}
              className="px-4 py-2.5 rounded-full bg-slate-900/95 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.3)] backdrop-blur-xl flex items-center gap-2 text-xs font-bold transition-all transform hover:scale-105 cursor-pointer"
              title="Open Interactive Mannequin Canvas"
            >
              <Wand2 className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>Visual Styler</span>
            </button>
          </>
        )}
        <button
          onClick={() => {
            setActiveChatOutfit(outfits[0] || null);
            setChatDrawerOpen(true);
          }}
          className="px-4 py-3 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white font-bold text-xs shadow-[0_0_25px_rgba(99,102,241,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.7)] flex items-center gap-2 transition-all transform hover:scale-105 cursor-pointer border border-white/20"
          title="Open AI Stylist Co-Pilot"
        >
          <Bot className="w-4 h-4 text-cyan-200" />
          <span>AI Stylist Co-Pilot</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      </div>

      <Footer />
    </div>
  );
}

export default App;
