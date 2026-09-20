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
      name: "Men's Smart Casual Sample",
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Women's Editorial Sample",
      url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Men's Minimalist Sample",
      url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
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
    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-[#EBE7E0] shadow-sm">
      <div className="text-center mb-6">
        <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">Step 1 of 3</span>
        <h2 className="font-editorial text-2xl sm:text-3xl text-[#1A1918] mt-1 font-semibold">
          Upload Your Photograph
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-md mx-auto">
          We analyze visual color characteristics and clothing silhouettes to coordinate your personalized looks.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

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
              ? 'border-[#C5A880] bg-[#FAF8F5]'
              : 'border-neutral-300 hover:border-neutral-400 bg-neutral-50/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/jpg"
            onChange={handleChange}
            className="hidden"
          />
          <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center justify-center mx-auto mb-4 text-[#C5A880]">
            <UploadCloud className="w-7 h-7" />
          </div>
          <p className="text-sm font-medium text-neutral-800">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-neutral-400 mt-1">
            Supports JPG, JPEG, PNG, or WEBP (Max 10MB)
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="relative aspect-4/5 max-w-xs mx-auto rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-sm">
            <img
              src={previewUrl}
              alt="Uploaded photo preview"
              className="w-full h-full object-cover"
            />
            <button
              onClick={handleRemove}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors shadow-xs"
              title="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xs mx-auto">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isAnalyzing}
              className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-neutral-700 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Replace</span>
            </button>
            <button
              onClick={handleRemove}
              disabled={isAnalyzing}
              className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-neutral-200 hover:bg-red-50 hover:border-red-200 text-neutral-600 hover:text-red-600 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          </div>

          <button
            onClick={handleContinue}
            disabled={isAnalyzing}
            className="w-full py-4 rounded-2xl bg-[#1A1918] hover:bg-neutral-800 text-white font-medium text-sm tracking-wide shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-[#C5A880]" />
                <span>Analyzing Styling Attributes...</span>
              </>
            ) : (
              <>
                <span>Analyze My Style</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Instant Demo Photo Selector */}
      <div className="mt-8 pt-6 border-t border-neutral-200/80">
        <p className="text-xs font-medium text-neutral-500 text-center mb-3 flex items-center justify-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
          Or try with demo reference portrait:
        </p>
        <div className="grid grid-cols-3 gap-3">
          {samplePhotos.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectSample(sample.url, sample.name)}
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl border border-neutral-200 hover:border-[#C5A880] hover:bg-[#FAF8F5] transition-all group text-left cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-200">
                <img src={sample.url} alt={sample.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <span className="text-[11px] text-neutral-600 text-center font-medium line-clamp-1">
                {sample.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-6 pt-4 border-t border-neutral-100 flex items-start gap-2.5 text-xs text-neutral-500 bg-neutral-50/70 p-3.5 rounded-xl">
        <Shield className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-neutral-700">Privacy Guarantee</p>
          <p className="text-[11px] mt-0.5 leading-relaxed">
            Your photograph is used only to generate personalized fashion recommendations. Images are processed in memory and never permanently stored.
          </p>
        </div>
      </div>
    </div>
  );
};
