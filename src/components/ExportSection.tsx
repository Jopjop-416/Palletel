import React, { useState } from 'react';
import { MaterialPalette } from '../types';
import { Icon } from './Icon';

interface Props {
  palette: MaterialPalette;
}

type ExportFormat = 'css' | 'tailwind' | 'json';

export function ExportSection({ palette }: Props) {
  const [format, setFormat] = useState<ExportFormat>('css');
  const [copied, setCopied] = useState(false);

  const generateCode = () => {
    switch (format) {
      case 'css':
        return `:root {\n${Object.entries(palette)
          .map(([key, val]) => `  --md-sys-color-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${val};`)
          .join('\n')}\n}`;
      case 'tailwind':
        return `module.exports = {\n  theme: {\n    extend: {\n      colors: {\n        md: {\n          sys: {\n            color: {\n${Object.entries(palette)
          .map(([key, val]) => `              ${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: '${val}',`)
          .join('\n')}\n            }\n          }\n        }\n      }\n    }\n  }\n};`;
      case 'json':
        return JSON.stringify(palette, null, 2);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E1E3E1] rounded-[24px] p-6 md:p-8 transition-colors duration-300">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="md-typescale-title-large text-[#1F1F1F] mb-1">Export Palette</h2>
          <p className="md-typescale-body-large text-[#444746]">Download or copy the generated tokens for your project.</p>
        </div>
        <div className="flex bg-[#F8F9FA] p-1 rounded-xl border border-transparent">
          {(['css', 'tailwind', 'json'] as ExportFormat[]).map(f => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`px-4 py-2 min-h-[48px] rounded-lg md-typescale-label-large capitalize transition-colors ${format === f ? 'bg-[#E1EAFD] text-[#1F1F1F]' : 'text-[#444746] hover:text-[#1F1F1F]'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="relative rounded-xl bg-[#F8F9FA] border border-[#E1E3E1] overflow-hidden">
        <div className="absolute top-4 right-4 flex gap-2">
           <button onClick={handleCopy} className="p-2 min-h-[48px] min-w-[48px] flex items-center justify-center bg-[#E1EAFD] text-[#1F1F1F] rounded-lg hover:bg-[#0061A4] hover:text-white transition-colors">
              {copied ? <Icon name="check" className="text-[20px]" /> : <Icon name="content_copy" className="text-[20px]" />}
           </button>
        </div>
        <pre className="p-6 overflow-x-auto md-typescale-body-large font-mono leading-relaxed text-[#1F1F1F]">
          <code>{generateCode()}</code>
        </pre>
      </div>
    </div>
  );
}
