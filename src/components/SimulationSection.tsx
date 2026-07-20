import React from 'react';
import { MaterialPalette, ColorVisionMode } from '../types';
import { simulatePaletteSequence } from '../utils/color-utils';

interface Props {
  basePalette: MaterialPalette;
}

const MODES: { id: ColorVisionMode, name: string }[] = [
  { id: 'normal', name: 'Normal Vision' },
  { id: 'protanopia', name: 'Protanopia' },
  { id: 'deuteranopia', name: 'Deuteranopia' },
  { id: 'tritanopia', name: 'Tritanopia' },
  { id: 'achromatopsia', name: 'Achromatopsia' }
];

export function SimulationSection({ basePalette }: Props) {
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {MODES.map((mode) => {
        const pal = simulatePaletteSequence(basePalette, mode.id);
        
        return (
          <div key={mode.id} className="bg-[#FFFFFF] border border-[#E1E3E1] rounded-[24px] overflow-hidden flex flex-col transition-colors duration-300">
            <div className="p-3 border-b border-[#E1E3E1] bg-[#F8F9FA] min-h-[48px] flex items-center justify-center">
               <h4 className="md-typescale-label-large text-[#444746] capitalize text-center text-xs">{mode.name}</h4>
            </div>
            <div className="flex-1 p-4 flex flex-col gap-3 transition-colors duration-300" style={{ backgroundColor: pal.background, color: pal.onBackground }}>
              
              {/* Mock App Context */}
              <div className="h-10 rounded-xl px-3 flex items-center justify-between transition-colors duration-300" style={{ backgroundColor: pal.surface, color: pal.onSurface }}>
                <div className="w-12 h-2.5 rounded opacity-40 transition-colors duration-300" style={{ backgroundColor: pal.onSurface }}></div>
                <div className="w-6 h-6 rounded-full transition-colors duration-300" style={{ backgroundColor: pal.primaryContainer }}></div>
              </div>

              {/* Content */}
              <div className="flex-1 p-4 rounded-xl space-y-3 transition-colors duration-300" style={{ backgroundColor: pal.primaryContainer, color: pal.onPrimaryContainer }}>
                <div className="w-full h-3 rounded opacity-90 transition-colors duration-300" style={{ backgroundColor: pal.onPrimaryContainer }}></div>
                <div className="w-3/4 h-2 rounded opacity-60 transition-colors duration-300" style={{ backgroundColor: pal.onPrimaryContainer }}></div>
                
                <div className="pt-3 flex gap-2">
                  <div className="flex-1 h-7 rounded-md transition-colors duration-300" style={{ backgroundColor: pal.primary }}></div>
                  <div className="flex-1 h-7 rounded-md border transition-colors duration-300" style={{ borderColor: pal.outline }}></div>
                </div>
              </div>
              
              {/* Error area */}
              <div className="p-2.5 rounded-xl flex items-center gap-2 transition-colors duration-300" style={{ backgroundColor: pal.errorContainer, color: pal.onErrorContainer }}>
                 <div className="w-2.5 h-2.5 rounded-full transition-colors duration-300" style={{ backgroundColor: pal.error }}></div>
                 <div className="w-20 h-2 rounded opacity-80" style={{ backgroundColor: pal.onErrorContainer }}></div>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}
