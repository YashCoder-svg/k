import { useState } from 'react';
import { Bookmark, X } from 'lucide-react';
import type { Question } from '@/types';

interface QuestionPanelProps {
  question: Question;
  questionNumber: number;
  isFlagged: boolean;
  onToggleFlag: () => void;
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#111827]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function QuestionPanel({
  question,
  questionNumber,
  isFlagged,
  onToggleFlag,
}: QuestionPanelProps) {
  const [showHowToAttempt, setShowHowToAttempt] = useState(false);

  return (
    <div className="flex-1 px-6 py-4 border-r border-[#E2E6EC] min-h-0 overflow-y-auto bg-white">
      {/* Top row: Question N & Revisit Later */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[14.5px] font-semibold text-[#374151]">
          Question {questionNumber}
        </span>

        <button
          onClick={onToggleFlag}
          className="flex items-center gap-1.5 text-[12.5px] text-[#4B5563] hover:text-[#1B5EBE] transition-colors cursor-pointer"
        >
          <Bookmark
            size={14}
            className={isFlagged ? 'text-[#1B5EBE] fill-[#1B5EBE]' : 'text-[#6B7280]'}
          />
          <span>Revisit Later</span>
        </button>
      </div>

      {/* How to Attempt? link for coding questions */}
      {question.type === 'coding' && question.prompt && (
        <div className="mb-4">
          <button
            onClick={() => setShowHowToAttempt((prev) => !prev)}
            className="text-[#2563EB] text-[12.5px] font-medium hover:underline cursor-pointer"
          >
            {question.prompt}
          </button>

          {showHowToAttempt && (
            <div className="mt-2 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-[3px] text-[12px] text-[#1E3A8A] relative">
              <button
                onClick={() => setShowHowToAttempt(false)}
                className="absolute top-2 right-2 text-[#1E3A8A]/60 hover:text-[#1E3A8A] cursor-pointer"
              >
                <X size={13} />
              </button>
              <div className="font-semibold mb-1">Instructions for Coding Question</div>
              <ul className="list-disc pl-4 space-y-0.5 text-[11.5px]">
                <li>Write your solution inside the provided method signature without modifying read-only regions.</li>
                <li>Click <strong>Compile and Test</strong> to verify against sample test cases or custom input.</li>
                <li>Click <strong>Submit Code</strong> when you are ready to finalize your solution.</li>
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Problem Title */}
      {question.title && (
        <h2 className="text-[13px] font-bold text-[#1F2937] mb-3">
          {question.title}
        </h2>
      )}

      {/* Main Problem Description */}
      <div className="text-[12.5px] text-[#374151] leading-[1.65] whitespace-pre-line">
        {renderInlineBold(question.text)}
      </div>

      {/* Rules bullet list */}
      {question.rules && question.rules.length > 0 && (
        <ul className="list-disc pl-8 my-2.5 space-y-2 text-[12.5px] text-[#374151] leading-[1.6]">
          {question.rules.map((rule, idx) => (
            <li key={idx}>{renderInlineBold(rule)}</li>
          ))}
        </ul>
      )}

      {/* Post-rules task summary */}
      {question.postRulesText && (
        <p className="text-[12.5px] text-[#374151] leading-[1.65] mt-3">
          {renderInlineBold(question.postRulesText)}
        </p>
      )}

      {/* Note section (italicized matching Mercer Mettl) */}
      {question.notes && question.notes.length > 0 && (
        <div className="mt-4">
          <div className="text-[12.5px] font-bold italic text-[#1F2937] mb-1.5">
            Note:
          </div>
          <ul className="list-disc pl-7 space-y-2 text-[12px] italic text-[#4B5563] leading-[1.6]">
            {question.notes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Coding Specifications, Examples & Explanation */}
      {question.type === 'coding' && (
        <div className="mt-5 flex flex-col gap-5 text-[12.5px] text-[#374151]">
          {/* Input Specification */}
          {question.inputSpecItems && question.inputSpecItems.length > 0 ? (
            <div>
              <div className="font-bold text-[#1F2937] mb-2">Input Specification</div>
              <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] space-y-1 leading-[1.6]">
                {question.inputSpecItems.map((item, idx) => (
                  <div key={idx}>
                    <strong className="font-semibold text-[#1F2937]">{item.label}</strong>
                    <span> : {item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : question.inputSpec ? (
            <div>
              <div className="font-bold text-[#1F2937] mb-2">Input Specification</div>
              <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] whitespace-pre-wrap">
                {question.inputSpec}
              </div>
            </div>
          ) : null}

          {/* Output Specification */}
          {question.outputSpecItems && question.outputSpecItems.length > 0 ? (
            <div>
              <div className="font-bold text-[#1F2937] mb-2">Output Specification</div>
              <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] space-y-1.5 leading-[1.6]">
                {question.outputSpecItems.map((item, idx) => (
                  <div key={idx}>
                    <strong className="font-semibold text-[#1F2937]">{item.label}</strong>
                    <span> : {item.description}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : question.outputSpec ? (
            <div>
              <div className="font-bold text-[#1F2937] mb-2">Output Specification</div>
              <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] whitespace-pre-wrap">
                {question.outputSpec}
              </div>
            </div>
          ) : null}

          {/* Structured Examples (matching Photo 2) */}
          {question.structuredExamples?.map((ex, idx) => (
            <div key={idx}>
              <div className="font-bold text-[#1F2937] mb-2">Example {idx + 1}:</div>
              <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] space-y-1 leading-[1.6] mb-2.5">
                {ex.inputs.map((inp, i) => (
                  <div key={i}>
                    <strong className="font-semibold text-[#1F2937]">{inp.label}</strong>
                    <span> : {inp.value}</span>
                  </div>
                ))}
              </div>
              <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] space-y-1 leading-[1.6]">
                {ex.outputs.map((out, i) => (
                  <div key={i}>
                    <strong className="font-semibold text-[#1F2937]">{out.label}</strong>
                    <span> : {out.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Fallback legacy examples */}
          {!question.structuredExamples &&
            question.examples?.map((ex, idx) => (
              <div key={idx}>
                <div className="font-bold text-[#1F2937] mb-2">Example {idx + 1}:</div>
                <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] mb-2 whitespace-pre-wrap font-mono">
                  {ex.input}
                </div>
                <div className="bg-[#F2F3F5] px-3.5 py-2.5 rounded-[2px] whitespace-pre-wrap font-mono">
                  {ex.output}
                </div>
              </div>
            ))}

          {/* Explanation */}
          {question.explanation && (
            <div className="pb-4">
              <div className="font-bold text-[#1F2937] mb-1.5">Explanation:</div>
              <div className="leading-[1.65] text-[#374151]">{question.explanation}</div>
              {question.explanationBullets && question.explanationBullets.length > 0 && (
                <ul className="list-disc pl-7 mt-2 space-y-1.5 text-[#374151] leading-[1.6]">
                  {question.explanationBullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
              {question.explanationFooter && (
                <p className="mt-2.5 text-[#374151] leading-[1.6]">
                  {question.explanationFooter}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
