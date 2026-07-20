import React, { useRef, useState } from 'react';
import { sourceColorFromImage, hexFromArgb } from '@material/material-color-utilities';
import { cn } from '../utils/helpers';
import { Icon } from './Icon';

interface ImageExtractorProps {
  setSourceColor: (c: string) => void;
}

export function ImageExtractor({ setSourceColor }: ImageExtractorProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedColor, setExtractedColor] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);
    setExtractedColor(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setImageSrc(src);

      const img = new Image();
      img.onload = async () => {
        try {
          const argb = await sourceColorFromImage(img);
          const hex = hexFromArgb(argb).toUpperCase();
          setSourceColor(hex);
          setExtractedColor(hex);
        } catch (error) {
          console.error('Error extracting color:', error);
        } finally {
          setIsExtracting(false);
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="mb-8">
      <h2 className="md-typescale-title-large text-[#1C1B1B] mb-3 px-1 font-bold flex items-center gap-2">
        Image Extractor
      </h2>
      
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload an image to extract color"
      />

      <button 
        type="button"
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3 min-h-[56px] rounded-2xl transition-all duration-200 cursor-pointer ",
          "bg-[#22005d] hover:bg-[#e9ddff] text-[#1C1B1B]",
          "active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-[#0061A4] group"
        )}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-[#0061A4] group-hover:bg-[#22005d] transition-colors">
          <Icon name="upload" className="text-[20px] text-[#4F378B] group-hover:text-[#e9ddff]" />
        </div>
        <div className="flex-1 overflow-hidden text-left">
          <p className="md-typescale-label-large text-white truncate group-hover:text-[#22005d]">
            {isExtracting ? 'Extracting...' : 'Upload Image'}
          </p>
          <p className="text-[12px] md-typescale-body-small text-white truncate group-hover:text-[#22005d]">
            Extract dominant color
          </p>
        </div>
      </button>

      {imageSrc && (
        <div className="mt-4 flex flex-col gap-3">
          <div className="rounded-2xl overflow-hidden border border-[#E1E3E1] bg-white h-32 relative flex items-center justify-center group">
            <img src={imageSrc} alt="Uploaded cover preview" className="w-full h-full object-cover transition-opacity duration-300" />
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setImageSrc(null);
                setExtractedColor(null);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-[#444746] hover:bg-[#ba1a1a]/10 hover:text-[#ba1a1a] transition-all duration-200 shadow-sm opacity-0 group-hover:opacity-100"
              title="Remove image"
            >
              <Icon name="remove" className="text-[20px]" />
            </button>
          </div>

          {extractedColor && (
            <div className="flex items-center gap-3 p-3 rounded-2xl border border-[#E1E3E1] bg-[#F8F9FA] transition-all">
              <div 
                className="w-10 h-10 rounded-full border border-black/10 flex-shrink-0 shadow-sm" 
                style={{ backgroundColor: extractedColor }} 
              />
              <div className="flex-1 overflow-hidden">
                <p className="md-typescale-label-large text-[#1C1B1B] truncate">Extracted Source</p>
                <p className="md-typescale-body-small text-[#444746] font-mono">{extractedColor}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
