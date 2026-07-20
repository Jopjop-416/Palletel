import React, { useState, useEffect } from 'react';
import tinycolor from 'tinycolor2';

interface Props {
  sourceColor: string;
  setSourceColor: (c: string) => void;
}

export function ColorGeneratorSection({ sourceColor, setSourceColor }: Props) {
  const [hex, setHex] = useState(sourceColor);
  const color = tinycolor(sourceColor);
  const rgb = color.toRgb();
  const hsl = color.toHsl();

  useEffect(() => {
    setHex(sourceColor.toUpperCase());
  }, [sourceColor]);

  const handleHexChange = (val: string) => {
    setHex(val);
    if (tinycolor(val).isValid()) {
      setSourceColor(tinycolor(val).toHexString());
    }
  };

  const handleSlider = (type: 'h' | 's' | 'l', val: number) => {
    const newHsl = { ...hsl, [type]: type === 'h' ? val : val / 100 };
    setSourceColor(tinycolor(newHsl).toHexString());
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row items-center gap-6 w-full">
         <div 
           className="relative w-20 h-20 rounded-full flex-shrink-0 border border-[#E1E3E1] overflow-hidden transition-colors" 
           style={{ backgroundColor: sourceColor }}
         >
           <input 
             type="color" 
             value={sourceColor}
             onChange={(e) => setSourceColor(e.target.value)}
             className="absolute inset-[-50%] w-[200%] h-[200%] cursor-pointer opacity-0"
             title="Pick color"
           />
         </div>
         <div className="flex-1 max-w-[400px] space-y-3 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-end justify-center w-full">
           <div className="w-full sm:flex-1">
             <label className="md-typescale-label-large text-[#444746] mb-1 block">Hex Value</label>
             <input 
                type="text" 
                value={hex}
                onChange={(e) => handleHexChange(e.target.value)}
                className="w-full bg-[#F8F9FA] border border-[#E1E3E1] min-h-[48px] rounded-xl px-4 py-2 font-mono md-typescale-body-large text-[#1F1F1F] focus:border-[#0061A4] focus:outline-none transition-colors"
             />
           </div>
           <div className="w-full sm:flex-1 flex gap-2">
             <div className="flex-1">
                <label className="md-typescale-label-large text-[#444746] mb-1 block text-center">R</label>
                <div className="bg-[#F8F9FA] border border-[#E1E3E1] rounded-xl min-h-[48px] px-2 py-2 font-mono md-typescale-body-large text-center text-[#1F1F1F] flex items-center justify-center">{rgb.r}</div>
             </div>
             <div className="flex-1">
                <label className="md-typescale-label-large text-[#444746] mb-1 block text-center">G</label>
                <div className="bg-[#F8F9FA] border border-[#E1E3E1] rounded-xl min-h-[48px] px-2 py-2 font-mono md-typescale-body-large text-center text-[#1F1F1F] flex items-center justify-center">{rgb.g}</div>
             </div>
             <div className="flex-1">
                <label className="md-typescale-label-large text-[#444746] mb-1 block text-center">B</label>
                <div className="bg-[#F8F9FA] border border-[#E1E3E1] rounded-xl min-h-[48px] px-2 py-2 font-mono md-typescale-body-large text-center text-[#1F1F1F] flex items-center justify-center">{rgb.b}</div>
             </div>
           </div>
         </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl">
         <div className="space-y-3">
           <div className="flex justify-between md-typescale-label-large text-[#444746]">
             <span>Hue</span>
             <span className="text-[#1F1F1F]">{Math.round(hsl.h)}°</span>
           </div>
           <div className="relative pt-1 flex items-center min-h-[48px]">
             <input 
               type="range" min="0" max="360" value={hsl.h} 
               onChange={(e) => handleSlider('h', parseFloat(e.target.value))}
               className="w-full appearance-none h-2 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-[#0061A4] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-none [&::-webkit-slider-thumb]:cursor-pointer transition-shadow duration-300"
             />
           </div>
         </div>
         <div className="space-y-3">
           <div className="flex justify-between md-typescale-label-large text-[#444746]">
             <span>Saturation</span>
             <span className="text-[#1F1F1F]">{Math.round(hsl.s * 100)}%</span>
           </div>
           <div className="relative pt-1 flex items-center min-h-[48px]">
             <input 
               type="range" min="0" max="100" value={hsl.s * 100} 
               onChange={(e) => handleSlider('s', parseFloat(e.target.value))}
               className="w-full appearance-none h-2 bg-[#E1E3E1] rounded-full outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-[#0061A4] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-none [&::-webkit-slider-thumb]:cursor-pointer transition-shadow duration-300"
             />
           </div>
         </div>
         <div className="space-y-3">
           <div className="flex justify-between md-typescale-label-large text-[#444746]">
             <span>Lightness</span>
             <span className="text-[#1F1F1F]">{Math.round(hsl.l * 100)}%</span>
           </div>
           <div className="relative pt-1 flex items-center min-h-[48px]">
             <input 
               type="range" min="0" max="100" value={hsl.l * 100} 
               onChange={(e) => handleSlider('l', parseFloat(e.target.value))}
               className="w-full appearance-none h-2 bg-[linear-gradient(to_right,#000,#fff)] rounded-full outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-[#0061A4] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:cursor-pointer transition-shadow duration-300"
             />
           </div>
         </div>
       </div>
    </div>
  );
}
