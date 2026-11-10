import { useState } from "react";
import { Award, BookOpen, Check, CheckCircle2, ChevronRight, HelpCircle, RotateCcw, Sparkles, X, XCircle } from "lucide-react";
import { getQuizForDay, type QuizQuestion } from "../quizData";

type InteractiveQuizProps = {
  dayNumber: number;
  onScoreUpdate?: (score: number, total: number) => void;
};

export default function InteractiveQuiz({ dayNumber, onScoreUpdate }: InteractiveQuizProps) {
  const questions = getQuizForDay(dayNumber);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectOption = (qIndex: number, optionIndex: number) => {
    if (selectedAnswers[qIndex] !== undefined) return; // already answered
    const nextAnswers = { ...selectedAnswers, [qIndex]: optionIndex };
    setSelectedAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === questions.length) {
      setShowResults(true);
      const correctCount = questions.filter((q, i) => nextAnswers[i] === q.correctIndex).length;
      if (onScoreUpdate) {
        onScoreUpdate(correctCount, questions.length);
      }
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setShowResults(false);
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.filter((q, i) => selectedAnswers[i] === q.correctIndex).length;
  const xpEarned = correctCount * 50;

  return (
    <div style={{ background: "#0d1117", border: "1px solid rgba(148, 163, 184, 0.16)", borderRadius: 14, padding: "24px", marginBottom: 24 }}>
      {/* HEADER */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20, borderBottom: "1px solid rgba(148, 163, 184, 0.12)", paddingBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(245, 158, 11, 0.15)", border: "1px solid rgba(245, 158, 11, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f59e0b" }}>
            <HelpCircle size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk', sans-serif", margin: 0 }}>
              End-of-Session Knowledge Quiz
            </h3>
            <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace" }}>
              Authoritative questions from DevOps reference literature
            </span>
          </div>
        </div>

        {/* STATUS PILL */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ padding: "4px 10px", borderRadius: 6, background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "#10b981", fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
            <Sparkles size={13} />
            <span>+{xpEarned} XP Earned</span>
          </div>
          {answeredCount > 0 && (
            <button
              onClick={handleReset}
              title="Retake quiz"
              style={{
                background: "transparent",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                borderRadius: 6,
                padding: "4px 8px",
                color: "#94a3b8",
                fontSize: 11,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* QUESTIONS LIST */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {questions.map((q, qIndex) => {
          const selectedOption = selectedAnswers[qIndex];
          const hasAnswered = selectedOption !== undefined;
          const isCorrect = hasAnswered && selectedOption === q.correctIndex;

          return (
            <div
              key={q.id}
              style={{
                background: "rgba(15, 23, 42, 0.6)",
                border: `1px solid ${
                  hasAnswered
                    ? isCorrect
                      ? "rgba(16, 185, 129, 0.4)"
                      : "rgba(244, 63, 94, 0.4)"
                    : "rgba(148, 163, 184, 0.12)"
                }`,
                borderRadius: 12,
                padding: "18px 20px",
              }}
            >
              {/* QUESTION TEXT */}
              <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    background: hasAnswered
                      ? isCorrect
                        ? "#10b981"
                        : "#f43f5e"
                      : "rgba(148, 163, 184, 0.15)",
                    color: hasAnswered ? "#070a12" : "#94a3b8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {qIndex + 1}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.5, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {q.question}
                  </div>
                  {q.bookReference && (
                    <div style={{ color: "#64748b", fontSize: 10, fontFamily: "'JetBrains Mono', monospace", marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                      <BookOpen size={11} />
                      <span>{q.bookReference}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* OPTIONS (A, B, C, D) */}
              <div style={{ display: "grid", gap: 8, paddingLeft: 36 }}>
                {q.options.map((option, optIndex) => {
                  const letter = String.fromCharCode(65 + optIndex);
                  const isThisSelected = selectedOption === optIndex;
                  const isThisCorrect = optIndex === q.correctIndex;

                  let optBackground = "rgba(255, 255, 255, 0.03)";
                  let optBorder = "1px solid rgba(148, 163, 184, 0.15)";
                  let optTextColor = "#cbd5e1";

                  if (hasAnswered) {
                    if (isThisCorrect) {
                      optBackground = "rgba(16, 185, 129, 0.15)";
                      optBorder = "1px solid #10b981";
                      optTextColor = "#86efac";
                    } else if (isThisSelected && !isThisCorrect) {
                      optBackground = "rgba(244, 63, 94, 0.15)";
                      optBorder = "1px solid #f43f5e";
                      optTextColor = "#fca5a5";
                    }
                  }

                  return (
                    <button
                      key={optIndex}
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(qIndex, optIndex)}
                      style={{
                        padding: "10px 14px",
                        borderRadius: 8,
                        background: optBackground,
                        border: optBorder,
                        color: optTextColor,
                        textAlign: "left",
                        cursor: hasAnswered ? "default" : "pointer",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        fontSize: 12,
                        lineHeight: 1.45,
                        transition: "all 0.15s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!hasAnswered) {
                          e.currentTarget.style.background = "rgba(56, 189, 248, 0.08)";
                          e.currentTarget.style.borderColor = "rgba(56, 189, 248, 0.4)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!hasAnswered) {
                          e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                          e.currentTarget.style.borderColor = "rgba(148, 163, 184, 0.15)";
                        }
                      }}
                    >
                      <span
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 4,
                          background: "rgba(0, 0, 0, 0.3)",
                          border: "1px solid rgba(148, 163, 184, 0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 10,
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 700,
                          color: isThisCorrect && hasAnswered ? "#10b981" : "#94a3b8",
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        {letter}
                      </span>
                      <span style={{ flex: 1 }}>{option}</span>
                      {hasAnswered && isThisCorrect && <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />}
                      {hasAnswered && isThisSelected && !isThisCorrect && <XCircle size={16} color="#f43f5e" style={{ flexShrink: 0, marginTop: 2 }} />}
                    </button>
                  );
                })}
              </div>

              {/* EXPLANATION ACCORDION */}
              {hasAnswered && (
                <div
                  style={{
                    marginTop: 14,
                    marginLeft: 36,
                    padding: "10px 14px",
                    borderRadius: 8,
                    background: isCorrect ? "rgba(16, 185, 129, 0.08)" : "rgba(244, 63, 94, 0.08)",
                    border: `1px solid ${isCorrect ? "rgba(16, 185, 129, 0.25)" : "rgba(244, 63, 94, 0.25)"}`,
                    fontSize: 12,
                    lineHeight: 1.55,
                    color: "#e2e8f0",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, color: isCorrect ? "#10b981" : "#f43f5e", marginBottom: 4, fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>
                    {isCorrect ? <Check size={13} /> : <X size={13} />}
                    <span>{isCorrect ? "Correct! +50 XP" : "Incorrect — Review Theory"}</span>
                  </div>
                  <div>{q.explanation}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* QUIZ COMPLETION BANNER */}
      {showResults && (
        <div style={{ marginTop: 20, padding: "14px 20px", background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(56,189,248,0.1))", borderRadius: 10, border: "1px solid rgba(16,185,129,0.4)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ color: "#10b981", fontSize: 13, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", display: "flex", alignItems: "center", gap: 6 }}>
              <Award size={16} />
              <span>Session Quiz Completed: {correctCount}/{questions.length} Correct</span>
            </div>
            <p style={{ color: "#94a3b8", fontSize: 12, margin: "2px 0 0" }}>
              Great effort! Review the explanations above and proceed to the hands-on lab project.
            </p>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#f59e0b", fontFamily: "'JetBrains Mono', monospace" }}>
            +{xpEarned} XP Credited
          </div>
        </div>
      )}
    </div>
  );
}
