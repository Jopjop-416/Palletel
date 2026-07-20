import React from 'react';
import { MaterialPalette } from '../types';
import tinycolor from 'tinycolor2';
import { Icon } from './Icon';

interface Props {
  palette: MaterialPalette;
}

export function PaletteSection({ palette }: Props) {
  const handleCopy = (colorName: string, hex: string) => {
    navigator.clipboard.writeText(hex);
  };

  const ColorCard = ({ name, hex, onHex, isBordered = false }: { name: string, hex: string, onHex: string, isBordered?: boolean }) => {
    return (
      <div 
        className={`rounded-[16px] p-4 min-h-[100px] flex flex-col justify-end group relative overflow-hidden transition-all duration-300 ease-out hover:scale-[1.03] ${isBordered ? 'border border-[#e7e0ec]' : ''}`}
        style={{ backgroundColor: hex }}
      >
        <button 
          onClick={() => handleCopy(name, hex)}
          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity min-w-[48px] min-h-[48px] flex items-center justify-center -m-1"
          title="Copy HEX"
          style={{ color: onHex }}
        >
           <Icon name="content_copy" className="text-[20px]" />
        </button>
        <span className="md-typescale-label-large truncate" style={{ color: onHex }}>
          {name.replace(/([A-Z])/g, ' $1').trim().replace(/^./, str => str.toUpperCase())}
        </span>
        <span className="font-mono md-typescale-body-large opacity-80 break-all" style={{ color: onHex, fontSize: '12px' }}>
          {hex.toUpperCase()}
        </span>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
      <ColorCard name="primary" hex={palette.primary} onHex={palette.onPrimary} />
      <ColorCard name="onPrimary" hex={palette.onPrimary} onHex={palette.primary} isBordered />
      <ColorCard name="primaryContainer" hex={palette.primaryContainer} onHex={palette.onPrimaryContainer} />
      <ColorCard name="onPrimaryContainer" hex={palette.onPrimaryContainer} onHex={palette.primaryContainer} isBordered />

      <ColorCard name="secondary" hex={palette.secondary} onHex={palette.onSecondary} />
      <ColorCard name="onSecondary" hex={palette.onSecondary} onHex={palette.secondary} isBordered />
      <ColorCard name="secondaryContainer" hex={palette.secondaryContainer} onHex={palette.onSecondaryContainer} />
      <ColorCard name="onSecondaryContainer" hex={palette.onSecondaryContainer} onHex={palette.secondaryContainer} isBordered />

      <ColorCard name="tertiary" hex={palette.tertiary} onHex={palette.onTertiary} />
      <ColorCard name="onTertiary" hex={palette.onTertiary} onHex={palette.tertiary} isBordered />
      <ColorCard name="tertiaryContainer" hex={palette.tertiaryContainer} onHex={palette.onTertiaryContainer} />
      <ColorCard name="onTertiaryContainer" hex={palette.onTertiaryContainer} onHex={palette.tertiaryContainer} isBordered />

      <ColorCard name="surface" hex={palette.surface} onHex={palette.onSurface} isBordered />
      <ColorCard name="surfaceVariant" hex={palette.surfaceVariant} onHex={palette.onSurfaceVariant} isBordered />
      <ColorCard name="error" hex={palette.error} onHex={palette.onError} />
      <ColorCard name="onError" hex={palette.onError} onHex={palette.error} isBordered />
    </div>
  );
}
