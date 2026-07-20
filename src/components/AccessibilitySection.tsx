import React from 'react';
import { MaterialPalette } from '../types';
import { checkWCAG } from '../utils/color-utils';

interface Props {
  palette: MaterialPalette;
}

export function AccessibilitySection({ palette }: Props) {
  const pairs = [
    { bg: palette.primary, fg: palette.onPrimary, name: 'Primary / On Primary' },
    { bg: palette.primaryContainer, fg: palette.onPrimaryContainer, name: 'Pri. Cont. / On Pri.' },
    { bg: palette.secondary, fg: palette.onSecondary, name: 'Secondary / On Secondary' },
    { bg: palette.tertiary, fg: palette.onTertiary, name: 'Tertiary / On Tertiary' },
    { bg: palette.background, fg: palette.onBackground, name: 'Bg / On Background' },
    { bg: palette.surface, fg: palette.onSurface, name: 'Surface / On Surface' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {pairs.map((pair, idx) => {
        const wcag = checkWCAG(pair.fg, pair.bg);
        
        return (
          <div key={idx} className="bg-[#FFFFFF] rounded-[24px] p-5 border border-[#E1E3E1] flex flex-col transition-colors duration-300">
            <h4 className="md-typescale-label-large text-[#444746] mb-4">{pair.name}</h4>
            
            <div className="flex gap-3 mb-5">
              <div className="flex-1 min-h-[56px] rounded-xl flex items-center justify-center md-typescale-label-large transition-colors duration-300 border border-[#E1E3E1]" style={{ backgroundColor: pair.bg, color: pair.fg }}>
                Text
              </div>
              <div className="flex-1 min-h-[56px] rounded-xl flex items-center justify-center md-typescale-title-large transition-colors duration-300 border border-[#E1E3E1]" style={{ backgroundColor: pair.bg, color: pair.fg }}>
                Large
              </div>
            </div>

            <div className="space-y-2 mt-auto">
              <div className="flex justify-between items-center bg-[#F8F9FA] p-3 min-h-[48px] rounded-xl border border-transparent">
                <span className="md-typescale-label-large text-[#1F1F1F]">AA Normal</span>
                {wcag.aa.normal ? (
                  <span className="text-[#146c2e] md-typescale-label-large flex items-center gap-1">✓ Pass ({wcag.ratio.toFixed(1)}:1)</span>
                ) : (
                  <span className="text-[#ba1a1a] md-typescale-label-large flex items-center gap-1">✗ Fail ({wcag.ratio.toFixed(1)}:1)</span>
                )}
              </div>
              <div className="flex justify-between items-center bg-[#F8F9FA] p-3 min-h-[48px] rounded-xl border border-transparent">
                <span className="md-typescale-label-large text-[#1F1F1F]">AAA Large</span>
                {wcag.aaa.large ? (
                  <span className="text-[#146c2e] md-typescale-label-large flex items-center gap-1">✓ Pass ({wcag.ratio.toFixed(1)}:1)</span>
                ) : (
                  <span className="text-[#ba1a1a] md-typescale-label-large flex items-center gap-1">✗ Fail ({wcag.ratio.toFixed(1)}:1)</span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
