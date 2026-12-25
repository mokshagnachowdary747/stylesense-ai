import React, { useState, useEffect } from 'react';
import type { Outfit, VtonPreset, VtonGenerateResponse } from '../types';
import { getVtonPresetsApi, generateVtonRenderApi } from '../services/api';
import {
  X,
  Sparkles,
  Download,
  Bookmark,
  BookmarkCheck,
  RefreshCw,
  Camera,
  Layers,
  Check,
  ChevronRight,
  ShieldCheck,
  Zap,
  Sliders,
  Image as ImageIcon
} from 'lucide-react';
import { DemoBadge } from './DemoBadge';

interface GenerativeTryOnModalProps {
  outfit: Outfit | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveToggle?: (outfit: Outfit) => void;
  isSaved?: boolean;
}

export const GenerativeTryOnModal: React.FC<GenerativeTryOnModalProps> = ({
  outfit,
  isOpen,
  onClose,
  onSaveToggle,
  isSaved = false,
}) => {
  const [poses, setPoses] = useState<VtonPreset[]>([]);
  const [environments, setEnvironments] = useState<VtonPreset[]>([]);
  const [selectedPose, setSelectedPose] = useState<string>('runway_editorial');
  const [selectedEnv, setSelectedEnv] = useState<string>('luxury_studio');
  const [selectedGender, setSelectedGender] = useState<'men' | 'women' | 'unisex'>('men');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>('Initializing VTON Neural Pipeline...');
  const [renderResult, setRenderResult] = useState<VtonGenerateResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState<'render' | 'split'>('render');

  useEffect(() => {
    if (isOpen) {
      loadPresets();
      if (outfit) {
        setSelectedGender((outfit.top?.gender as any) || 'men');
        // Auto-generate initial render if not present
        if (!renderResult || renderResult.outfit_name !== outfit.name) {
          handleGenerate(outfit, selectedPose, selectedEnv, (outfit.top?.gender as any) || 'men');
        }
      }
    }
  }, [isOpen, outfit?.id]);

  const loadPresets = async () => {
    try {
      const data = await getVtonPresetsApi();
      setPoses(data.poses);
      setEnvironments(data.environments);
    } catch (e) {
      console.error('Failed to load VTON presets', e);
    }
  };

  const handleGenerate = async (
    targetOutfit: Outfit,
    pose: string,
    environment: string,
    gender: 'men' | 'women' | 'unisex'
  ) => {
    setIsGenerating(true);
    setErrorMessage(null);

    const steps = [
      'Extracting textile drape & color science...',
      'Mapping silhouette onto high-fashion model posture...',
      'Calibrating studio specular lighting & shadow depth...',
      'Synthesizing photorealistic haute couture render...',
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      stepIdx = (stepIdx + 1) % steps.length;
      setGenerationStep(steps[stepIdx]);
    }, 700);

    try {
      const result = await generateVtonRenderApi({
        outfit: targetOutfit,
        pose,
        environment,
        gender,
      });
      setRenderResult(result);
    } catch (err: any) {
      setErrorMessage(err.message || 'Generative Try-On render failed. Please retry.');
    } finally {
      clearInterval(interval);
      setIsGenerating(false);
    }
  };

  if (!isOpen || !outfit) return null;

  const handleDownload = () => {
    if (!renderResult?.image_url) return;
    const a = document.createElement('a');
    a.href = renderResult.image_url;
    a.download = `stylesense-tryon-${outfit.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-5xl my-auto rounded-3xl bg-slate-900 border border-white/15 shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-slate-950/80 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-cyan-500 to-fuchsia-500 text-slate-950 shadow-md">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-white tracking-wide">
                  Generative AI Virtual Try-On
                </h3>
                <DemoBadge label="VTON NEURAL STUDIO" variant="gold" size="sm" />
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                {outfit.name} • Dual-Engine Diffusion Compositor
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {renderResult && (
              <button
                type="button"
                onClick={handleDownload}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer border border-white/10 transition-colors"
                title="Download high-resolution editorial render"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Download HD</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors border border-transparent hover:border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content: Split Showcase (Left) + Customization Panel (Right) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 min-h-0">
          {/* Left Column: Try-On Render Showcase (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col items-center justify-center bg-radial from-slate-950/80 via-slate-900 to-slate-950 relative border-b lg:border-b-0 lg:border-r border-white/10">
            {isGenerating ? (
              <div className="w-full max-w-sm aspect-[3/4] rounded-2xl border border-cyan-500/30 bg-slate-950/90 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.2)]">
                {/* Glowing Background Pulse */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-fuchsia-500/10 to-transparent animate-pulse" />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-3xl bg-cyan-950/60 border border-cyan-400 flex items-center justify-center text-cyan-400 mb-5 animate-spin">
                    <RefreshCw className="w-8 h-8" />
                  </div>
                  <h4 className="font-editorial text-lg font-bold text-white mb-2">
                    Synthesizing Editorial Try-On
                  </h4>
                  <p className="text-xs text-cyan-300 font-mono tracking-wide animate-pulse min-h-[36px]">
                    {generationStep}
                  </p>
                  <div className="w-48 h-1.5 rounded-full bg-slate-800 overflow-hidden mt-6">
                    <div className="w-full h-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 animate-[shimmer_1.5s_infinite]" />
                  </div>
                </div>
              </div>
            ) : renderResult?.image_url ? (
              <div className="relative w-full max-w-md flex flex-col items-center">
                {/* View Comparison Switcher */}
                <div className="flex items-center gap-1.5 mb-3 p-1 bg-slate-950/80 rounded-xl border border-white/10 self-end">
                  <button
                    type="button"
                    onClick={() => setCompareMode('render')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      compareMode === 'render' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    AI Render
                  </button>
                  <button
                    type="button"
                    onClick={() => setCompareMode('split')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      compareMode === 'split' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Split View
                  </button>
                </div>

                {compareMode === 'split' ? (
                  <div className="grid grid-cols-2 gap-3 w-full">
                    {/* Catalog Hero Image */}
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 bg-slate-950 relative shadow-xl">
                      <img
                        src={outfit.top?.image || outfit.image || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80'}
                        alt="Garment Catalog"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/80 border border-white/20 text-[10px] font-mono text-white">
                        Product Photo
                      </div>
                    </div>

                    {/* VTON AI Render */}
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-cyan-400/50 bg-slate-950 relative shadow-[0_0_25px_rgba(6,182,212,0.3)]">
                      <img
                        src={renderResult.image_url}
                        alt="AI Virtual Try-On Render"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-400 text-[10px] font-mono text-cyan-300 font-bold">
                        VTON Studio
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Single High-Res Render View */
                  <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative group">
                    <img
                      src={renderResult.image_url}
                      alt="AI Virtual Try-On Render"
                      className="w-full h-full object-cover"
                    />

                    {/* Bottom Floating Telemetry Badge */}
                    <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/85 border border-white/15 backdrop-blur-md flex items-center justify-between text-[11px] font-mono">
                      <span className="text-cyan-300 font-semibold truncate max-w-[240px]">
                        {renderResult.render_engine}
                      </span>
                      <span className="text-emerald-400 font-bold">
                        ₹{outfit.estimated_budget.toLocaleString()} INR
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center p-8">
                <Camera className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                <p className="text-slate-400 text-sm">Select your styling preferences and generate your first look.</p>
              </div>
            )}
          </div>

          {/* Right Column: Customization Controls (5 Cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 overflow-y-auto bg-slate-900/60">
            <div className="space-y-6">
              {/* Outfit Summary Card */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Active Ensemble</span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    ₹{outfit.estimated_budget.toLocaleString()}
                  </span>
                </div>
                <h4 className="font-bold text-white text-base mb-2">{outfit.name}</h4>
                <div className="text-[11px] text-slate-300 space-y-1 font-mono">
                  <p className="truncate">👕 <span className="text-slate-400">Top:</span> {outfit.top?.name}</p>
                  {!outfit.is_one_piece && outfit.bottom && (
                    <p className="truncate">👖 <span className="text-slate-400">Bottom:</span> {outfit.bottom?.name}</p>
                  )}
                  <p className="truncate">👟 <span className="text-slate-400">Footwear:</span> {outfit.shoes?.name}</p>
                </div>
              </div>

              {/* Pose Selection */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Model Pose & Stance:</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {poses.map((p) => {
                    const isSelected = selectedPose === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPose(p.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-950/40 text-white shadow-[0_0_12px_rgba(6,182,212,0.25)]'
                            : 'border-white/10 bg-slate-950/40 text-slate-400 hover:text-white hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1 font-semibold text-xs">
                          <span>{p.icon}</span>
                          <span>{p.name}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 line-clamp-1">{p.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Environment / Scene Selection */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-fuchsia-400" />
                  <span>Studio Scene Backdrop:</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {environments.map((env) => {
                    const isSelected = selectedEnv === env.id;
                    return (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() => setSelectedEnv(env.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-fuchsia-400 bg-fuchsia-950/40 text-white shadow-[0_0_12px_rgba(217,70,239,0.25)]'
                            : 'border-white/10 bg-slate-950/40 text-slate-400 hover:text-white hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1 font-semibold text-xs">
                          <span>{env.icon}</span>
                          <span>{env.name}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 line-clamp-1">{env.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Model Gender Presentation */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-2 uppercase tracking-wider">
                  Model Styling Silhouette:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['men', 'women', 'unisex'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setSelectedGender(g)}
                      className={`py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-all ${
                        selectedGender === g
                          ? 'border-white/30 bg-white/15 text-white shadow-sm'
                          : 'border-white/10 bg-slate-950/40 text-slate-400 hover:text-white'
                      }`}
                    >
                      {g === 'men' ? "Men's" : g === 'women' ? "Women's" : 'Unisex'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Error Message if any */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/30 text-rose-300 text-xs">
                {errorMessage}
              </div>
            )}

            {/* Action Bar */}
            <div className="space-y-2 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleGenerate(outfit, selectedPose, selectedEnv, selectedGender)}
                disabled={isGenerating}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-fuchsia-500 hover:from-cyan-400 hover:to-fuchsia-400 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>{isGenerating ? 'Rendering...' : '✨ Generate Try-On Render'}</span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ephemeral Neural Processing</span>
                </span>
                <span>8K Vogue Editorial</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
