import { useState } from "preact/hooks";
import {
  BOUNTY_QUIZ_QUESTIONS,
  calculateBountyFromQuiz,
  type QuizQuestion,
} from "../data/bountyQuiz";

type BountyQuizModalProps = {
  isOpen: boolean;
  onComplete: (bounty: number) => void;
  onClose: () => void;
};

export function BountyQuizModal({ isOpen, onComplete, onClose }: BountyQuizModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (!isOpen) return null;

  const question = BOUNTY_QUIZ_QUESTIONS[step] as QuizQuestion | undefined;
  const isLast = step === BOUNTY_QUIZ_QUESTIONS.length - 1;
  const isFirst = step === 0;
  const currentPoints = question ? (answers[question.id] ?? 0) : 0;

  const handleSelect = (questionId: string, points: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: points }));
  };

  const handleNext = () => {
    if (isLast) {
      const totalPoints = BOUNTY_QUIZ_QUESTIONS.reduce(
        (sum, q) => sum + (answers[q.id] ?? 0),
        0
      );
      const bounty = calculateBountyFromQuiz(totalPoints);
      onComplete(bounty);
    } else {
      setStep((s) => s + 1);
    }
  };

  const handlePrev = () => {
    if (isFirst) return;
    setStep((s) => s - 1);
  };

  const canAdvance = question && answers[question.id] !== undefined;

  return (
    <div class="bounty-quiz-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-title">
      <div class="bounty-quiz-modal">
        <h2 id="quiz-title" class="bounty-quiz-modal-title">
          ¿Cuál es tu recompensa?
        </h2>
        <p class="bounty-quiz-modal-subtitle">
          Responde las preguntas para estimar tu recompensa en berries (pregunta {step + 1} de{" "}
          {BOUNTY_QUIZ_QUESTIONS.length})
        </p>

        {question && (
          <div class="bounty-quiz-modal-question">
            <p class="bounty-quiz-modal-question-text">{question.question}</p>
            <div class="bounty-quiz-modal-options" role="radiogroup" aria-label={question.question}>
              {question.options.map((opt) => (
                <label
                  key={opt.label}
                  class={`bounty-quiz-modal-option ${answers[question.id] === opt.points ? "bounty-quiz-modal-option--selected" : ""}`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={opt.points}
                    checked={answers[question.id] === opt.points}
                    onChange={() => handleSelect(question.id, opt.points)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div class="bounty-quiz-modal-actions">
          <button
            type="button"
            class="bounty-btn bounty-quiz-modal-btn-secondary"
            onClick={onClose}
          >
            Cancelar
          </button>
          <div class="bounty-quiz-modal-actions-right">
            {!isFirst && (
              <button
                type="button"
                class="bounty-btn bounty-quiz-modal-btn-secondary"
                onClick={handlePrev}
              >
                Anterior
              </button>
            )}
            <button
              type="button"
              class="bounty-btn"
              onClick={handleNext}
              disabled={!canAdvance}
            >
              {isLast ? "Calcular recompensa" : "Siguiente"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
