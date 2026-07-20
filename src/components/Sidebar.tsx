import React, { useState } from 'react';
import { ColorVisionMode, ThemeMode } from '../types';
import { cn } from '../utils/helpers';
import { ImageExtractor } from './ImageExtractor';

interface SidebarProps {
  visionMode: ColorVisionMode;
  setVisionMode: (m: ColorVisionMode) => void;
  sourceColor: string;
  setSourceColor: (c: string) => void;
  isOpen: boolean;
  setIsOpen: (b: boolean) => void;
}

const PRESETS = [
  { name: 'Material Blue', color: '#0061A4' },
  { name: 'Vibrant Teal', color: '#006D3B' },
  { name: 'Deep Amber', color: '#8C5000' },
  { name: 'Crimson Red', color: '#B3261E' },
  { name: 'Ocean Cyan', color: '#006874' },
  { name: 'Soft Purple', color: '#6750A4' },
];

function PresetButton({ preset, isSelected, onClick }: { preset: typeof PRESETS[0], isSelected: boolean, onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: isSelected || isHovered ? preset.color : '#FFFFFF',
        color: isSelected || isHovered ? '#FFFFFF' : '#1C1B1B',
        borderColor: '#C4C7C8'
      }}
      className={cn(
        "p-3 min-h-[48px] rounded-full border text-[12px] md-typescale-label-large transition-all duration-300 flex items-center gap-2"
      )}
      title={preset.name}
    >
      <div 
        className="w-3.5 h-3.5 rounded-full flex-shrink-0" 
        style={{ backgroundColor: isSelected || isHovered ? '#FFFFFF' : preset.color }} 
      />
      <span className="truncate">{preset.name.split(' ')[1] || preset.name}</span>
    </button>
  );
}

export function Sidebar({ visionMode, setVisionMode, sourceColor, setSourceColor, isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden transition-opacity" 
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside className={cn(
        "fixed md:relative z-50 w-[280px] md:w-[320px] bg-[#F8F8F8] h-full flex flex-col flex-shrink-0 transition-transform duration-300 md:translate-x-0 inset-y-0 left-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
      <div className="p-6 flex-1 overflow-y-auto bg-[#F8F8F8]">
        <div className="flex items-center gap-3 mb-8">
          <img src="/logo.png" alt="Palettel" className="h-8 object-contain" />
        </div>

        <div className="space-y-8">
          {/* Vision Mode */}
<section>
  <h2 className="md-typescale-title-large text-[#1C1B1B] mb-3 flex items-center gap-2 px-1">
    Vision Mode
  </h2>

  <div className="space-y-2">
    {(
      [
        "normal",
        "protanopia",
        "deuteranopia",
        "tritanopia",
        "achromatopsia",
      ] as ColorVisionMode[]
    ).map((mode) => {
      const isActive = visionMode === mode;

      return (
        <button
          key={mode}
          onClick={() => setVisionMode(mode)}
          className={cn(
            "w-full text-left px-4 py-3 min-h-[48px] rounded-full md-typescale-label-large capitalize transition-all duration-200 ease-in-out",
            "flex items-center justify-between",

            // ACTIVE
            isActive
              ? "bg-[#DCDAF5] text-[#1C1B1B] hover:bg-[#DCDAF5]"
              : "text-[#1C1B1B] hover:bg-[#EBEBEB] hover:text-[#1C1B1B]"
          )}
        >
          <span>{mode}</span>
        </button>
      );
    })}
  </div>
</section>

          {/* Image Color Extractor */}
          <ImageExtractor setSourceColor={setSourceColor} />

          {/* Presets */}
          <section>
            <h2 className="md-typescale-title-large text-[#1C1B1B] mb-3 px-1 font-bold">Preset Palette</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PRESETS.map((preset) => (
                <PresetButton
                  key={preset.name}
                  preset={preset}
                  isSelected={sourceColor.toUpperCase() === preset.color.toUpperCase()}
                  onClick={() => setSourceColor(preset.color)}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </aside>
    </>
  );
}
