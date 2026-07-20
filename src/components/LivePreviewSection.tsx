import React, { useState } from 'react';
import { MaterialPalette } from '../types';
import { Icon } from './Icon';

interface Props {
  palette: MaterialPalette;
  isDark: boolean;
}

export function LivePreviewSection({ palette, isDark }: Props) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="rounded-[28px] overflow-hidden border border-[#E1E3E1] relative max-w-4xl mx-auto flex flex-col transition-colors duration-500 bg-[#FFFFFF]" style={{ height: '700px', backgroundColor: palette.background, color: palette.onBackground }}>
      
      {/* App Bar */}
      <header className="h-[72px] px-4 flex items-center justify-between transition-colors duration-500" style={{ backgroundColor: palette.surface, color: palette.onSurface }}>
        <div className="flex items-center gap-4">
          <button className="p-3 rounded-full hover:bg-black/5 transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center">
            <Icon name="menu" className="text-[24px]" />
          </button>
          <span className="md-typescale-title-large">Material Journey</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-3 rounded-full hover:bg-black/5 transition-colors min-h-[48px] min-w-[48px] flex items-center justify-center">
            <Icon name="search" className="text-[24px]" />
          </button>
          <div className="w-12 h-12 rounded-full ml-1 flex items-center justify-center font-bold text-sm transition-colors duration-500" style={{ backgroundColor: palette.primaryContainer, color: palette.onPrimaryContainer }}>
             A
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Navigation Rail (Desktop) */}
        <nav className="w-20 hidden md:flex flex-col items-center py-4 gap-8 transition-colors duration-500" style={{ backgroundColor: palette.surface, color: palette.onSurfaceVariant }}>
           <button className="w-[56px] h-[56px] rounded-[16px] flex items-center justify-center mb-4 transition-all active:scale-95" style={{ backgroundColor: palette.tertiaryContainer, color: palette.onTertiaryContainer }}>
             <Icon name="favorite" className="text-[24px]" />
           </button>
           
           {[
             { icon: "favorite", label: 'Liked' },
             { icon: "share", label: 'Shared' },
             { icon: "chat", label: 'Inbox' }
           ].map((nav, idx) => (
             <div key={idx} className="flex flex-col items-center gap-1 cursor-pointer group" onClick={() => setActiveTab(idx)}>
               <div className={`w-14 h-8 rounded-full flex items-center justify-center transition-colors ${activeTab === idx ? '' : 'group-hover:bg-black/5'}`}
                 style={activeTab === idx ? { backgroundColor: palette.secondaryContainer } : {}}
               >
                 <Icon name={nav.icon} filled={activeTab === idx} className="text-[22px]" style={{ color: activeTab === idx ? palette.onSecondaryContainer : palette.onSurfaceVariant }} />
               </div>
               <span className="text-[12px] font-medium tracking-wide" style={{ color: activeTab === idx ? palette.onSurface : palette.onSurfaceVariant }}>{nav.label}</span>
             </div>
           ))}
        </nav>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          
          {/* Hero Card */}
          <div className="rounded-[28px] p-6 sm:p-8 relative overflow-hidden transition-colors duration-500" style={{ backgroundColor: palette.primaryContainer, color: palette.onPrimaryContainer }}>
             <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 transform translate-x-1/3 -translate-y-1/3 transition-colors duration-500" style={{ backgroundColor: palette.primary }}></div>
             <h2 className="md-typescale-headline-large mb-3 relative z-10">Welcome to M3</h2>
             <p className="mb-8 max-w-md relative z-10 md-typescale-body-large opacity-90">Experience the dynamic color system. The entire interface adapts to your chosen source color, ensuring accessibility and harmony across light and dark themes.</p>
             <div className="flex gap-3 relative z-10">
               <button className="px-6 py-2.5 min-h-[48px] rounded-full md-typescale-label-large transition-all hover:scale-[1.02] active:scale-95" style={{ backgroundColor: palette.primary, color: palette.onPrimary }}>Get Started</button>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Outlined Card */}
             <div className="rounded-[20px] p-5 border transition-colors duration-500" style={{ borderColor: palette.outline, backgroundColor: palette.surface }}>
                <div className="flex items-start justify-between mb-4">
                   <div className="w-12 h-12 rounded-full transition-colors duration-500" style={{ backgroundColor: palette.secondaryContainer }}></div>
                   <button className="p-2 -mr-2 min-h-[48px] min-w-[48px] flex items-center justify-center"><Icon name="more_vert" className="text-[20px] opacity-70" /></button>
                </div>
                <h3 className="md-typescale-title-large mb-2">Outlined Component</h3>
                <p className="md-typescale-body-large opacity-80 mb-6">This card uses the outline variant for its border and surface for its background.</p>
                <div className="flex gap-2">
                   <button className="px-5 py-2.5 min-h-[48px] rounded-full md-typescale-label-large border transition-colors" style={{ borderColor: palette.outline, color: palette.primary }}>Action 1</button>
                </div>
             </div>

             {/* Elevated Card */}
             <div className="rounded-[20px] p-5 transition-all duration-500 border" style={{ backgroundColor: palette.surface, color: palette.onSurface, borderColor: palette.outlineVariant }}>
                <h3 className="md-typescale-title-large mb-2">Tonal Elevation</h3>
                <p className="md-typescale-body-large opacity-80 mb-6">Material 3 uses background color tones to separate elements instead of heavy drop shadows.</p>
                
                {/* Text Field Mock */}
                <div className="rounded-t-[4px] border-b-[2px] px-4 py-2 mt-auto transition-colors duration-500 min-h-[56px] flex flex-col justify-center" style={{ backgroundColor: palette.surfaceVariant, borderColor: palette.primary }}>
                   <span className="md-typescale-label-large" style={{ color: palette.primary, fontSize: '12px' }}>Input Label</span>
                   <div className="md-typescale-body-large pt-0.5" style={{ color: palette.onSurface }}>Text content here...</div>
                </div>
             </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center p-4 rounded-[20px] transition-colors duration-500" style={{ backgroundColor: palette.errorContainer, color: palette.onErrorContainer }}>
             <div className="flex gap-3 sm:gap-4 items-start w-full sm:w-auto flex-1">
               <div className="p-2.5 rounded-full shrink-0" style={{ backgroundColor: palette.error, color: palette.onError }}>
                 <Icon name="info" className="text-[20px]" />
               </div>
               <div className="flex-1">
                 <div className="md-typescale-body-large font-medium">Accessibility Note</div>
                 <div className="md-typescale-body-large mt-0.5 opacity-90 leading-snug text-[14px]">Ensure all custom elements maintain at least a 4.5:1 ratio for optimal viewing.</div>
               </div>
             </div>
             <button className="md-typescale-label-large min-h-[48px] px-4 rounded-full self-end sm:self-auto mt-2 sm:mt-0 hover:bg-black/5 transition-colors">Dismiss</button>
          </div>

        </main>
      </div>

      {/* FAB - Adjusted for mobile */}
      <button className="absolute bottom-24 md:bottom-6 right-4 md:right-6 w-[56px] h-[56px] rounded-[16px] flex items-center justify-center transition-all hover:scale-105 active:scale-95 z-20" style={{ backgroundColor: palette.primaryContainer, color: palette.onPrimaryContainer }}>
        <Icon name="add" className="text-[24px]" />
      </button>

      {/* Bottom Navigation (Mobile) */}
      <nav className="md:hidden h-20 flex items-center justify-around px-2 border-t transition-colors duration-500 z-10" style={{ backgroundColor: palette.surface, borderColor: palette.outlineVariant }}>
           {[
             { icon: "favorite", label: 'Liked' },
             { icon: "share", label: 'Shared' },
             { icon: "chat", label: 'Inbox' }
           ].map((nav, idx) => (
             <div key={idx} className="flex flex-col items-center justify-center gap-1 cursor-pointer w-full h-full group" onClick={() => setActiveTab(idx)}>
               <div className={`w-16 h-8 rounded-full flex items-center justify-center transition-colors ${activeTab === idx ? '' : 'group-hover:bg-black/5'}`}
                 style={activeTab === idx ? { backgroundColor: palette.secondaryContainer } : {}}
               >
                 <Icon name={nav.icon} filled={activeTab === idx} className="text-[24px]" style={{ color: activeTab === idx ? palette.onSecondaryContainer : palette.onSurfaceVariant }} />
               </div>
               <span className="text-[12px] font-medium tracking-wide" style={{ color: activeTab === idx ? palette.onSurface : palette.onSurfaceVariant }}>{nav.label}</span>
             </div>
           ))}
      </nav>

    </div>
  );
}
