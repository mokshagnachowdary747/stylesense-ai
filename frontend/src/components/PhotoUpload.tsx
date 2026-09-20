import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, X, RefreshCw, ArrowRight, Shield, AlertCircle, Sparkles } from 'lucide-react';

interface PhotoUploadProps {
  onPhotoSelected: (file: File) => void;
  isAnalyzing: boolean;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({ onPhotoSelected, isAnalyzing }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const samplePhotos = [
    {
      name: "Full-Body Head-to-Toe (Men)",
      url: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Full-Body Head-to-Toe (Women)",
      url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Men's Smart Casual Sample",
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Women's Editorial Sample",
      url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const handleFile = (file: File) => {
    setErrorMessage(null);
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setErrorMessage('Please upload a valid JPG, JPEG, PNG, or WEBP image.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage('File size exceeds 10MB limit. Please upload a smaller image.');
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setErrorMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSelectSample = async (sampleUrl: string, sampleName: string) => {
    try {
      setErrorMessage(null);
      const res = await fetch(sampleUrl);
      const blob = await res.blob();
      const file = new File([blob], `${sampleName.toLowerCase().replace(/\s+/g, '-')}.jpg`, {
        type: 'image/jpeg',
      });
      handleFile(file);
    } catch (err) {
      setErrorMessage('Could not load sample photograph. Please upload your own photo.');
    }
  };

  const handleContinue = () => {
    if (selectedFile) {
      onPhotoSelected(selectedFile);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#0D121F]/85 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
      <div className="text-center mb-6">
        <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-bold">STEP 01 // BIOMETRIC & SILHOUETTE SCAN</span>
        <h2 className="font-editorial text-2xl sm:text-3xl text-white mt-1 font-bold">
          Upload Your Photograph
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-md mx-auto">
          Neural vision scanner analyzes visual color undertones, vertical body proportions, and silhouette contours.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Head-to-toe full body banner tip */}
      <div className="mb-4 p-3.5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-center gap-3 text-xs text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
        <div>
          <span className="font-bold text-white block">Head-to-Toe Silhouette & Optimal Fit Detection</span>
          <span className="text-[11px] text-cyan-300/80">
            Upload a full-length head-to-toe photo to calculate acromion shoulder balance, torso-to-leg proportions, and receive an optimal fit recommendation (Relaxed, Slim, Tailored, etc.)!
          </span>
        </div>
      </div>

      {/* Upload Box or Preview */}
      {!previewUrl ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
            dragActive
              ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_25px_rgba(6,182,212,0.3)]'
              : 'border-slate-700/80 hover:border-cyan-500/60 bg-slate-900/40 hover:bg-slate-900/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/jpg"
            onChange={handleChange}
            className="hidden"
          />
          <div className="w-14 h-14 rounded-2xl bg-cyan-950/50 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.25)] flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <UploadCloud className="w-7 h-7 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          </div>
          <p className="text-sm font-medium text-slate-200">
            Click to upload or drag and drop image
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            JPG, JPEG, PNG, or WEBP (Max 10MB)
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="relative aspect-4/5 max-w-xs mx-auto rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.2)]">
            <img
              src={previewUrl}
              alt="Uploaded photo preview"
              className="w-full h-full object-cover"
            />
            {/* High-tech animated scanner beam when analyzing */}
            {isAnalyzing && (
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00F5FF] animate-scanline z-10" />
            )}
            <button
              onClick={handleRemove}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/80 hover:bg-red-600 text-white flex items-center justify-center transition-colors border border-white/20 shadow-xs cursor-pointer z-20"
              title="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xs mx-auto">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isAnalyzing}
              className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-white/10 hover:border-cyan-500/40 bg-slate-900/60 hover:bg-slate-800 text-slate-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Replace</span>
            </button>
            <button
              onClick={handleRemove}
              disabled={isAnalyzing}
              className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-white/10 hover:bg-red-950/40 hover:border-red-500/40 text-slate-400 hover:text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>

          <button
            onClick={handleContinue}
            disabled={isAnalyzing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                <span>Executing Multimodal Scan...</span>
              </>
            ) : (
              <>
                <span>Initialize AI Stylist Scan</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Instant Demo Photo Selector */}
      <div className="mt-8 pt-6 border-t border-white/10">
        <p className="text-xs font-mono text-cyan-400 text-center mb-3 flex items-center justify-center gap-1.5 font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          OR LOAD REFERENCE BIOMETRIC PORTRAIT:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {samplePhotos.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSample(sample.url, sample.name)}
              className="flex flex-col items-center gap-2 p-2.5 rounded-xl border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-950/20 bg-slate-900/40 transition-all group text-left cursor-pointer backdrop-blur-md"
            >
              <div className="w-full aspect-square rounded-lg overflow-hidden bg-slate-950 border border-white/5">
                <img src={sample.url} alt={sample.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform opacity-80 group-hover:opacity-100" />
              </div>
              <span className="text-[11px] text-slate-300 text-center font-medium line-clamp-1 group-hover:text-cyan-300">
                {sample.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-6 pt-4 border-t border-white/5 flex items-start gap-2.5 text-xs text-slate-400 bg-slate-900/40 p-3.5 rounded-xl border border-white/5">
        <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-slate-200">Zero-Retention Privacy Guarantee</p>
          <p className="text-[11px] mt-0.5 leading-relaxed text-slate-400">
            Biometric analysis runs in-memory. Image data is never written to disk or used for training.
          </p>
        </div>
      </div>
    </div>
  );
};
