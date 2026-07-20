import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { ColorVisionMode } from './types';

export default function App() {
  const [sourceColor, setSourceColor] = useState('#6750A4');
  const [visionMode, setVisionMode] = useState<ColorVisionMode>('normal');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen bg-[#F8F8F8] text-[#1D1B20] font-sans flex overflow-hidden">
        <Sidebar 
          visionMode={visionMode} setVisionMode={setVisionMode}
          sourceColor={sourceColor} setSourceColor={setSourceColor}
          isOpen={sidebarOpen} setIsOpen={setSidebarOpen}
        />
        <main className="flex-1 w-full bg-[#F8F8F8] relative p-2 md:p-3 overflow-hidden">
          <div className="h-full w-full flex flex-col">
            <MainContent 
              sourceColor={sourceColor}
              setSourceColor={setSourceColor}
              visionMode={visionMode}
              isDark={false}
              onMenuClick={() => setSidebarOpen(true)}
            />
          </div>
        </main>
    </div>
  );
}

