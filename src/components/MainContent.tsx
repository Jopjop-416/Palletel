import React, { useMemo } from 'react';
import { ColorVisionMode, MaterialPalette } from '../types';
import { getAppTheme, simulatePaletteSequence, getLuminanceScore } from '../utils/color-utils';
import { ColorGeneratorSection } from './ColorGeneratorSection';
import { PaletteSection } from './PaletteSection';
import { AccessibilitySection } from './AccessibilitySection';
import { ContrastCheckerSection } from './ContrastCheckerSection';
import { SimulationSection } from './SimulationSection';
import { LivePreviewSection } from './LivePreviewSection';
import { ExportSection } from './ExportSection';
import { Icon } from './Icon';

interface MainContentProps {
  sourceColor: string;
  setSourceColor: (c: string) => void;
  visionMode: ColorVisionMode;
  isDark: boolean;
  onMenuClick: () => void;
}

export function MainContent({ sourceColor, setSourceColor, visionMode, isDark, onMenuClick }: MainContentProps) {
  const basePalette = useMemo(() => getAppTheme(sourceColor, isDark), [sourceColor, isDark]);
  const simulatedPalette = useMemo(() => simulatePaletteSequence(basePalette, visionMode), [basePalette, visionMode]);
  
  const score = getLuminanceScore(simulatedPalette);

  return (
    <div className="flex flex-col h-full bg-transparent">
      <header className="h-[72px] flex items-center px-4 md:px-8 bg-[#F8F8F8] text-[#F8F8F8] flex-shrink-0 transition-colors duration-300">
        <button 
          onClick={onMenuClick}
          className="p-3 mr-2 md:hidden rounded-full hover:bg-black/5 text-[#1C1B1B] transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center"
        >
          <Icon name="menu" className="text-[24px]" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 md:space-y-8 bg-[#ffffff] rounded-[32px] transition-colors duration-300">
        
        {/* Header and Generator */}
        <section className="flex flex-col md:flex-row gap-6 items-start">
          <div className="flex-1 bg-[#FFFFFF] p-6 rounded-[24px] border border-[#E1E3E1] transition-all duration-300 w-full">
            <h2 className="md-typescale-title-large text-[#1F1F1F] mb-6">Color Generator</h2>
            <ColorGeneratorSection sourceColor={sourceColor} setSourceColor={setSourceColor} />
          </div>
          
          {/* Score Card */}
          <div className="w-full md:w-72 bg-[#0061A4] rounded-[24px] p-6 relative overflow-hidden group border border-[#E1E3E1] transition-all duration-300">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#D1E4FF] opacity-20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
            <div className="relative z-10">
              <div className="md-typescale-label-large text-[#D1E4FF] mb-2 uppercase">Accessibility Score</div>
              <div className="flex items-end gap-2 mb-4">
                <span className="md-typescale-display-large font-light text-white">{score}</span>
                <span className="md-typescale-title-large opacity-90 pb-1.5 text-[#D1E4FF]">
                  {score >= 90 ? 'Excellent' : score >= 70 ? 'Good' : score >= 50 ? 'Fair' : 'Poor'}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#001D36] rounded-full overflow-hidden mt-4">
                <div 
                  className="h-full rounded-full transition-all duration-700 ease-out bg-[#D1E4FF]" 
                  style={{ width: `${score}%` }}
                />
              </div>
              <p className="mt-5 text-[12px] text-[#D1E4FF] opacity-80 capitalize tracking-wide font-medium">
                Mode: {visionMode}
              </p>
            </div>
          </div>
        </section>

        {/* Tonal Palette */}
        <section className="bg-[#FFFFFF] p-4 sm:p-6 rounded-[24px] transition-all duration-300">
          <h2 className="md-typescale-title-large text-[#1F1F1F] mb-6">Generated Palette</h2>
          <PaletteSection palette={simulatedPalette} />
        </section>

        {/* Accessibility Analysis */}
        <section className="bg-[#FFFFFF] p-4 sm:p-6 rounded-[24px]  transition-all duration-300">
          <h2 className="md-typescale-title-large text-[#1F1F1F] mb-6">WCAG Analysis</h2>
          <AccessibilitySection palette={simulatedPalette} />
        </section>

        {/* Contrast Checker & Auto-Fix */}
        <section className="bg-[#FFFFFF] transition-all duration-300">
          <ContrastCheckerSection />
        </section>

        {/* Simulation Grid */}
        {visionMode === 'normal' && (
          <section className="bg-[#FFFFFF] p-4 sm:p-6 rounded-[24px] transition-all duration-300">
            <h2 className="md-typescale-title-large text-[#1F1F1F] mb-6">Color Blind Simulation</h2>
            <SimulationSection basePalette={basePalette} />
          </section>
        )}

        {/* Live Preview */}
        <section className="bg-[#FFFFFF] p-4 sm:p-6 rounded-[24px]  transition-all duration-300">
          <h2 className="md-typescale-title-large text-[#1F1F1F] mb-6">Live UI Preview</h2>
          <LivePreviewSection palette={simulatedPalette} isDark={isDark} />
        </section>

        {/* Export */}
        <section className="bg-[#FFFFFF] p-4 sm:p-6 rounded-[24px]  mb-8 transition-all duration-300">
           <ExportSection palette={basePalette} />
        </section>
      </div>
    </div>
  );
}
