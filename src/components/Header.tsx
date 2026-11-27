import { useState } from 'react';
import { Clock, Settings } from 'lucide-react';
import lpuLogo from '../assets/lpu-logo.png';

interface HeaderProps {
  formattedTime: string;
  lastSaved: number;
  onSubmit: () => void;
}

export function Header({ formattedTime, lastSaved, onSubmit }: HeaderProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => { });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => { });
      setIsFullscreen(false);
    }
  };

  return (
    <header className="w-full bg-[#13246B] text-white select-none relative z-30 pb-[22px]">
      <div className="h-[60px] px-6 flex items-center justify-between">
        {/* Left cluster: Logo + Candidate name + Test title & Save status */}
        <div className="flex items-center gap-4">
          <div className="bg-white px-2.5 py-1 rounded-[2px] flex items-center justify-center h-[38px] shadow-sm">
            <img src={lpuLogo} alt="LPU Logo" className="h-[28px] w-auto object-contain" />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-white/85 text-[11.5px] leading-tight font-normal">
              Vaishnavi
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-white text-[13px] font-semibold tracking-[0.01em] leading-tight">
                MERCER METTL
              </span>
              <span className="text-white/40 text-[13px] leading-none">/</span>
              <div className="flex items-center gap-1.5 text-white/85">
                {/* Cloud check icon matching Mercer Mettl */}
                <svg
                  className="w-[15px] h-[15px] text-white/80"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                  <path d="m9.5 13.5 1.8 1.8 3.7-3.8" />
                </svg>
                <span className="text-[12px] leading-tight">
                  Saved: {lastSaved} {lastSaved === 1 ? 'second' : 'seconds'} ago
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right cluster: Timer + Utility Icons + Finish Assessment */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-white mr-1">
            <Clock size={15} className="text-white/85" />
            <span className="text-[12.5px] font-medium tabular-nums tracking-[0.01em]">
              Assessment Time: {formattedTime}
            </span>
          </div>

          {/* 4-corner fullscreen / exit fullscreen icon */}
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'Toggle Fullscreen'}
            className="text-white/80 hover:text-white transition-colors p-1 cursor-pointer"
          >
            <svg
              className="w-[17px] h-[17px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 14h6v6" />
              <path d="M20 10h-6V4" />
              <path d="M14 4v6h6" />
              <path d="M10 20v-6H4" />
              <path d="M14 14h6v6" />
              <path d="M10 4v6H4" />
            </svg>
          </button>

          <button
            title="Settings"
            className="text-white/80 hover:text-white transition-colors p-1 cursor-pointer"
          >
            <Settings size={17} />
          </button>

          <button
            onClick={onSubmit}
            className="bg-[#0E1B52]/70 hover:bg-[#1B3185] border border-white/65 text-white px-4 h-[32px] text-[12px] font-medium rounded-[3px] transition-colors cursor-pointer ml-1"
          >
            Finish Assessment
          </button>
        </div>
      </div>
    </header>
  );
}
