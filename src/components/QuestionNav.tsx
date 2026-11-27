import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Section } from '@/types';

interface QuestionNavProps {
  sections: Section[];
  currentSectionIndex: number;
  totalQuestions: number;
  currentQuestion: number;
  onSectionChange: (index: number) => void;
  onQuestionChange: (index: number) => void;
  onNextSection: () => void;
}

export function QuestionNav({
  sections,
  currentSectionIndex,
  totalQuestions,
  currentQuestion,
  onSectionChange,
  onQuestionChange,
  onNextSection,
}: QuestionNavProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [showPalette, setShowPalette] = useState(false);

  const maxVisible = 10;
  let start = Math.max(0, currentQuestion - Math.floor(maxVisible / 2));
  let end = start + maxVisible;
  if (end > totalQuestions) {
    end = totalQuestions;
    start = Math.max(0, end - maxVisible);
  }
  const visibleIndices = Array.from({ length: end - start }, (_, i) => start + i);

  const currentSection = sections[currentSectionIndex];
  const isLastSection = currentSectionIndex === sections.length - 1;

  return (
    <div className="bg-white border-b border-[#E2E6EC] rounded-t-[3px] relative z-20">
      <div className="flex items-center justify-between px-4 h-[48px]">
        {/* Left: Section dropdown + Filled navy info button */}
        <div className="flex items-center gap-2 relative">
          <select
            value={currentSectionIndex}
            onChange={(e) => onSectionChange(Number(e.target.value))}
            className="h-[32px] min-w-[215px] px-3 pr-8 text-[12.5px] font-normal text-[#374151] border border-[#D1D5DB] rounded-[3px] bg-[#F5F6F8] appearance-none cursor-pointer hover:border-[#9CA3AF] transition-colors focus:outline-none focus:border-[#1B5EBE]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='%234B5563'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 10px center',
            }}
          >
            {sections.map((sec, idx) => (
              <option key={sec.id} value={idx}>
                {sec.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowInfo((prev) => !prev)}
            title="Section Information"
            className="w-[32px] h-[32px] flex items-center justify-center border border-[#D1D5DB] rounded-[3px] bg-white hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            <svg className="w-[15px] h-[15px]" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8.5" fill="#1F3568" />
              <circle cx="10" cy="6.2" r="1.1" fill="white" />
              <rect x="9" y="8.6" width="2" height="5.6" rx="0.8" fill="white" />
            </svg>
          </button>

          {showInfo && (
            <div className="absolute left-0 top-[40px] w-[280px] bg-white border border-[#D1D5DB] rounded shadow-md p-3 text-[12px] text-[#374151] z-50">
              <div className="font-semibold text-[#111827] mb-1">{currentSection.name}</div>
              <p className="text-[#6B7280] leading-relaxed">
                Total Questions: {totalQuestions}. You can switch between sections or revisit flagged questions before finishing the assessment.
              </p>
            </div>
          )}
        </div>

        {/* Center: Question navigation pills + Grid overview button */}
        <div className="flex items-center gap-1.5 relative">
          <button
            onClick={() => onQuestionChange(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="w-7 h-7 flex items-center justify-center text-[#9CA3AF] hover:text-[#374151] transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-default"
            title="Previous Question"
          >
            <ChevronLeft size={16} />
          </button>

          {visibleIndices.map((i) => {
            const isActive = i === currentQuestion;
            return (
              <button
                key={i}
                onClick={() => onQuestionChange(i)}
                className={`min-w-[34px] h-[30px] px-2.5 text-[12.5px] font-medium rounded-[2px] border transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#CBD5E1] border-b-2 border-b-[#1B5EBE] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'border-[#D1D5DB] bg-white text-[#6B7280] hover:border-[#9CA3AF] hover:bg-[#F9FAFB]'
                }`}
              >
                {i + 1}
              </button>
            );
          })}

          <button
            onClick={() => onQuestionChange(Math.min(totalQuestions - 1, currentQuestion + 1))}
            disabled={currentQuestion === totalQuestions - 1}
            className="w-7 h-7 flex items-center justify-center text-[#9CA3AF] hover:text-[#374151] transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-default"
            title="Next Question"
          >
            <ChevronRight size={16} />
          </button>

          <button
            onClick={() => setShowPalette((prev) => !prev)}
            title="Question Overview"
            className="w-[32px] h-[30px] flex items-center justify-center border border-[#D1D5DB] rounded-[2px] bg-white hover:bg-[#F3F4F6] text-[#374151] transition-colors ml-1 cursor-pointer"
          >
            {/* Crisp 2x2 filled square grid icon matching Mercer Mettl */}
            <svg className="w-[13px] h-[13px]" viewBox="0 0 16 16" fill="currentColor">
              <rect x="1.5" y="1.5" width="5.2" height="5.2" rx="0.6" />
              <rect x="9.3" y="1.5" width="5.2" height="5.2" rx="0.6" />
              <rect x="1.5" y="9.3" width="5.2" height="5.2" rx="0.6" />
              <rect x="9.3" y="9.3" width="5.2" height="5.2" rx="0.6" />
            </svg>
          </button>

          {showPalette && (
            <div className="absolute right-0 top-[38px] w-[240px] bg-white border border-[#D1D5DB] rounded shadow-md p-3 z-50">
              <div className="text-[11.5px] font-semibold text-[#374151] mb-2">
                Questions ({totalQuestions})
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: totalQuestions }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onQuestionChange(idx);
                      setShowPalette(false);
                    }}
                    className={`h-[28px] text-[12px] rounded-[2px] border cursor-pointer ${
                      idx === currentQuestion
                        ? 'border-[#1B5EBE] bg-[#E8F0FE] text-[#1B5EBE] font-semibold'
                        : 'border-[#D1D5DB] text-[#4B5563] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Green Next Section button */}
        <div className="flex items-center">
          <button
            onClick={onNextSection}
            className="bg-[#218838] hover:bg-[#1B742F] text-white px-4 h-[32px] text-[12.5px] font-medium rounded-[3px] transition-colors shadow-xs cursor-pointer"
          >
            {isLastSection ? 'First Section' : 'Next Section'}
          </button>
        </div>
      </div>
    </div>
  );
}
