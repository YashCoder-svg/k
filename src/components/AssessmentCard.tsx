import { useState, useEffect, useCallback } from 'react';
import { sections } from '@/data/questions';
import { QuestionNav } from './QuestionNav';
import { QuestionPanel } from './QuestionPanel';
import { AnswerPanel } from './AnswerPanel';
import { CodeEditorPanel } from './CodeEditorPanel';
import { Header } from './Header';
import { Footer } from './Footer';
import SubmissionScreen from '../pages/SubmissionScreen';

export function AssessmentCard() {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [submittedCodingIds, setSubmittedCodingIds] = useState<Set<number>>(new Set());
  const [revisitFlags, setRevisitFlags] = useState<Set<number>>(new Set());
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastSaved, setLastSaved] = useState(0);
  const [assessmentSeconds, setAssessmentSeconds] = useState(29 * 60 + 32); // 00:29:32

  const currentSection = sections[currentSectionIndex];
  const questions = currentSection.questions;
  const question = questions[currentQuestion];
  const selectedOptions = (answers[question.id] as string[]) || [];
  const codeValue = (answers[question.id] as string) || '';
  const isFlagged = revisitFlags.has(question.id);

  // Assessment countdown timer
  useEffect(() => {
    if (isSubmitted) return;
    const interval = setInterval(() => {
      setAssessmentSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const formattedTime = formatTime(assessmentSeconds);

  // Auto-save counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLastSaved((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Reset last saved when answer changes
  useEffect(() => {
    setLastSaved(0);
  }, [answers, currentQuestion]);

  const handleSelect = useCallback(
    (optionId: string) => {
      setAnswers((prev) => {
        const current = (prev[question.id] as string[]) || [];
        if (question.type === 'single') {
          return { ...prev, [question.id]: [optionId] };
        } else {
          if (current.includes(optionId)) {
            return { ...prev, [question.id]: current.filter((id) => id !== optionId) };
          } else {
            return { ...prev, [question.id]: [...current, optionId] };
          }
        }
      });
    },
    [question.id, question.type]
  );

  const handleCodeChange = useCallback(
    (newCode: string) => {
      setAnswers((prev) => ({ ...prev, [question.id]: newCode }));
    },
    [question.id]
  );

  const handleCodeSubmit = useCallback(() => {
    setSubmittedCodingIds((prev) => {
      const next = new Set(prev);
      next.add(question.id);
      return next;
    });
  }, [question.id]);

  const handleClear = useCallback(() => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: question.type === 'coding' ? question.starterCode || '' : [],
    }));
  }, [question.id, question.type, question.starterCode]);

  const handleToggleFlag = useCallback(() => {
    setRevisitFlags((prev) => {
      const next = new Set(prev);
      if (next.has(question.id)) {
        next.delete(question.id);
      } else {
        next.add(question.id);
      }
      return next;
    });
  }, [question.id]);

  const attemptedCount = questions.filter((q) => {
    if (q.type === 'coding') {
      return submittedCodingIds.has(q.id);
    }
    const ans = answers[q.id];
    return Array.isArray(ans) && ans.length > 0;
  }).length;

  const handleNextSection = useCallback(() => {
    setCurrentSectionIndex((prev) => (prev + 1) % sections.length);
    setCurrentQuestion(0);
  }, []);

  const handleSubmit = useCallback(() => {
    setIsSubmitted(true);
  }, []);

  if (isSubmitted) {
    return <SubmissionScreen />;
  }

  return (
    <div className="h-screen overflow-hidden bg-[#E9ECEF] flex flex-col">
      {/* Top Navy Header (with extra bottom backdrop so the white card overlaps it) */}
      <Header
        formattedTime={formattedTime}
        lastSaved={lastSaved}
        onSubmit={handleSubmit}
      />

      {/* Elevated Main White Workspace Card */}
      <main className="flex-1 min-h-0 px-4 pb-2 -mt-[22px] relative z-40 flex flex-col">
        <div className="flex-1 min-h-0 w-full bg-white border border-[#D5DBE3] rounded-t-[3px] shadow-sm flex flex-col overflow-hidden">
          {/* Question & Section Navigation Bar */}
          <QuestionNav
            sections={sections}
            currentSectionIndex={currentSectionIndex}
            onSectionChange={(index) => {
              setCurrentSectionIndex(index);
              setCurrentQuestion(0);
            }}
            totalQuestions={questions.length}
            currentQuestion={currentQuestion}
            onQuestionChange={setCurrentQuestion}
            onNextSection={handleNextSection}
          />

          {/* Split Workspace Panels */}
          <div className="flex flex-1 min-h-0 overflow-hidden">
            {/* Left: Question Statement */}
            <div
              className={`${
                question.type === 'coding' ? 'w-[45%]' : 'w-[55%]'
              } flex flex-col min-h-0 transition-all duration-200`}
            >
              <QuestionPanel
                question={question}
                questionNumber={currentQuestion + 1}
                isFlagged={isFlagged}
                onToggleFlag={handleToggleFlag}
              />
            </div>

            {/* Right: Code Editor or MCQ Answer Panel */}
            <div
              className={`${
                question.type === 'coding' ? 'w-[55%]' : 'w-[45%]'
              } flex flex-col min-h-0 transition-all duration-200`}
            >
              {question.type === 'coding' ? (
                <CodeEditorPanel
                  question={question}
                  code={codeValue}
                  attemptedCount={attemptedCount}
                  totalQuestions={questions.length}
                  onCodeChange={handleCodeChange}
                  onCodeSubmit={handleCodeSubmit}
                />
              ) : (
                <div className="flex flex-col flex-1 min-h-0">
                  <div className="px-4 py-1.5 bg-[#F8F9FB] border-b border-[#E2E6EC] text-[11.5px] font-medium text-[#4B5563]">
                    Attempted: {attemptedCount}/{questions.length}
                  </div>
                  <AnswerPanel
                    question={question}
                    selectedOptions={selectedOptions}
                    onSelect={handleSelect}
                    onClear={handleClear}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <Footer />
    </div>
  );
}
