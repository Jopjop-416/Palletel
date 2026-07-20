import React, { useState, useEffect } from 'react';
import { checkWCAG } from '../utils/color-utils';
import { Icon } from './Icon';
import tinycolor from 'tinycolor2';

// Helper to calculate slightly lighter/darker colors to find a passing ratio
function adjustLightnessToPass(fgHex: string, bgHex: string, targetRatio: number = 4.5): string {
  const fg = tinycolor(fgHex);
  const bg = tinycolor(bgHex);
  
  if (!fg.isValid() || !bg.isValid()) return fgHex;

  const bgLum = bg.getLuminance();
  
  // Decide whether to lighten or darken foreground
  const isBgDark = bgLum < 0.5;
  
  let currentFg = fg.toRgb();
  let bestHex = fgHex;
  const step = 5;

  for (let i = 0; i < 50; i++) {
    const currentLum = tinycolor(currentFg).getLuminance();
    let ratio = 1;
    if (bgLum > currentLum) {
      ratio = (bgLum + 0.05) / (currentLum + 0.05);
    } else {
      ratio = (currentLum + 0.05) / (bgLum + 0.05);
    }

    if (ratio >= targetRatio) {
      bestHex = tinycolor(currentFg).toHexString().toUpperCase();
      break;
    }

    if (isBgDark) {
      currentFg.r = Math.min(255, currentFg.r + step);
      currentFg.g = Math.min(255, currentFg.g + step);
      currentFg.b = Math.min(255, currentFg.b + step);
    } else {
      currentFg.r = Math.max(0, currentFg.r - step);
      currentFg.g = Math.max(0, currentFg.g - step);
      currentFg.b = Math.max(0, currentFg.b - step);
    }
  }

  return bestHex;
}

export function ContrastCheckerSection() {
  const [fgColor, setFgColor] = useState('#1C1B1B');
  const [bgColor, setBgColor] = useState('#FFFFFF');

  const wcag = checkWCAG(fgColor, bgColor);
  const isPassing = wcag.aa.normal;
  
  let suggestedFg = fgColor;
  if (!isPassing) {
    suggestedFg = adjustLightnessToPass(fgColor, bgColor, 4.5);
  }

  return (
    <div className="bg-[#FFFFFF] rounded-[32px] p-6 md:p-8 border border-[#E1E3E1]">
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="md-typescale-title-large text-[#1C1B1B] mb-2">Contrast Checker & Auto-Fix</h2>
          <p className="md-typescale-body-large text-[#444746]">
            Test custom color combinations. If they don't meet WCAG standards, we'll suggest the closest accessible alternative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block md-typescale-label-large text-[#444746] mb-2">Text Color (Foreground)</label>
              <div className="flex items-center bg-[#f1f1f1] rounded-full overflow-hidden transition-colors pr-2">
                <div className="relative w-12 h-8 ml-3 mr-1 rounded-full overflow-hidden flex-shrink-0 border border-black/10">
                  <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: fgColor }} />
                  <input 
                    type="color" 
                    value={fgColor} 
                    onChange={(e) => setFgColor(e.target.value)}
                    className="absolute inset-0 w-20 h-20 -top-2 -left-2 opacity-0 cursor-pointer z-10"
                  />
                </div>
                <input 
                  type="text" 
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="flex-1 min-h-[48px] px-2 bg-transparent md-typescale-body-large text-[#1C1B1B] focus:outline-none font-mono uppercase"
                  maxLength={7}
                />
              </div>
            </div>

            <div>
              <label className="block md-typescale-label-large text-[#444746] mb-2">Background Color</label>
              <div className="flex items-center bg-[#f1f1f1] rounded-full overflow-hidden  transition-colors pr-2">
                <div className="relative w-12 h-8 ml-3 mr-1 rounded-full overflow-hidden flex-shrink-0 border border-black/10">
                  <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: bgColor }} />
                  <input 
                    type="color" 
                    value={bgColor} 
                    onChange={(e) => setBgColor(e.target.value)}
                    className="absolute inset-0 w-20 h-20 -top-2 -left-2 opacity-0 cursor-pointer z-10"
                  />
                </div>
                <input 
                  type="text" 
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="flex-1 min-h-[48px] px-2 bg-transparent md-typescale-body-large text-[#1C1B1B] focus:outline-none font-mono uppercase"
                  maxLength={7}
                />
              </div>
            </div>

            <button 
              onClick={() => {
                const temp = fgColor;
                setFgColor(bgColor);
                setBgColor(temp);
              }}
              className="flex items-center gap-2 px-4 min-h-[48px] text-[#444746] hover:bg-[#F8F8F8] rounded-xl transition-colors md-typescale-label-large"
            >
              <Icon name="swap_horiz" className="text-[16px]" />
              Swap Colors
            </button>
          </div>

          {/* Results */}
          <div className="flex flex-col">
            <div 
              className="flex-1 min-h-[120px] rounded-2xl flex flex-col items-center justify-center border border-[#E1E3E1] transition-colors p-6 text-center"
              style={{ backgroundColor: bgColor, color: fgColor }}
            >
              <span className="md-typescale-title-large">Preview Text</span>
              <span className="md-typescale-body-large mt-1">This is how your text will look.</span>
            </div>

            <div className="mt-4 flex gap-4">
              <div className="flex-1 bg-[#F8F8F8] p-4 rounded-xl border border-transparent">
                <div className="md-typescale-label-large text-[#444746] mb-1">Contrast Ratio</div>
                <div className="text-2xl font-bold font-mono text-[#1C1B1B]">
                  {wcag.ratio.toFixed(2)}:1
                </div>
              </div>
              <div className="flex-1 bg-[#F8F8F8] p-4 rounded-xl border border-transparent">
                <div className="md-typescale-label-large text-[#444746] mb-1">WCAG Status</div>
                <div className="flex items-center gap-2">
                  {isPassing ? (
                    <span className="text-[#146c2e] font-bold flex items-center gap-1 md-typescale-body-large"><Icon name="check" className="text-[20px]"/> Pass</span>
                  ) : (
                    <span className="text-[#ba1a1a] font-bold flex items-center gap-1 md-typescale-body-large"><Icon name="close" className="text-[20px]"/> Fail</span>
                  )}
                </div>
              </div>
            </div>

            {/* Smart Suggestion */}
            {!isPassing && suggestedFg !== fgColor && (
              <div className="mt-4 bg-[#E1EAFD] p-4 rounded-xl flex items-center justify-between">
                <div>
                  <div className="md-typescale-label-large text-[#1C1B1B] mb-1">Recommended Fix</div>
                  <div className="md-typescale-body-large text-[#1C1B1B]">
                    Use <span className="font-mono font-bold">{suggestedFg}</span> for acceptable contrast.
                  </div>
                </div>
                <button
                  onClick={() => setFgColor(suggestedFg)}
                  className="bg-[#0061A4] text-white px-4 min-h-[40px] rounded-full text-xs flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  Apply Fix
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
