"use client";

interface AnnouncementRibbonProps {
  content: string;
}

import { X, Megaphone } from "lucide-react";
import { useState } from "react";

export default function AnnouncementRibbon({ content }: AnnouncementRibbonProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!content || !isVisible) return null;

  return (
    <div className="bg-white text-red-600 py-2 relative border-b border-red-100 shadow-sm z-[60]">
      <div className="responsive-container flex items-center h-full gap-4">
        
        {/* LEFT: MEGAPHONE */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <Megaphone size={16} className="text-red-500" />
        </div>

        {/* CENTER: SCROLLING CONTENT */}
        <div className="flex-1 overflow-hidden">
          <div className="flex items-center justify-center animate-marquee-slow whitespace-nowrap">
            <p className="text-[11px] sm:text-sm font-bold tracking-tight">
              {content}
            </p>
          </div>
        </div>

        {/* RIGHT: CLOSE BUTTON */}
        <button 
          onClick={() => setIsVisible(false)}
          className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-gray-50 hover:bg-gray-100 transition-colors text-[10px] sm:text-xs font-bold text-gray-400 hover:text-gray-600 border border-gray-200 shadow-sm shrink-0"
        >
          <X size={14} />
          <span className="hidden sm:inline">Close</span>
        </button>
      </div>
    </div>
  );
}
