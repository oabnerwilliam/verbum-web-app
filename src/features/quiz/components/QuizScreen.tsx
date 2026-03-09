import { Toast } from "@/core/components/ui/Toast"
import type { QuizStep } from "../hooks/useQuizWizard"
import { useQuizWizard } from "../hooks/useQuizWizard"
import { QuizButton } from "./QuizButton"
import { QuizOptions } from "./QuizOptions"

export const QuizScreen = ({
  step,
  onNext,
  canGoNext,
  isLastStep,
  quiz,
}: {
  step: QuizStep
  onNext: () => void
  canGoNext: boolean
  isLastStep: boolean
  quiz: ReturnType<typeof useQuizWizard>["quiz"]
}) => {
  return (
    <div className="w-full px-6 flex-1 flex flex-col justify-center items-center">
      <div className="self-stretch flex flex-col items-center justify-center gap-12">
        <p className="text-body font-bold text-text-primary text-3xl">
          {step.question}
        </p>
        <QuizOptions
          options={step.options}
          onOptionPress={quiz.setSelectedOption}
          getOptionStatus={quiz.getOptionStatus}
          getOptionSelected={quiz.getOptionSelected}
          disabled={quiz.isAnswered}
          correctAnswerId={step.correctAnswerId}
          answered={quiz.answered}
        />
        <div className="self-stretch flex flex-col items-center justify-center gap-4">
          {quiz.showToast && quiz.toastType && (
            <Toast
              message={
                quiz.toastType === "correct"
                  ? "Resposta correta!"
                  : "Resposta Incorreta!"
              }
              type={quiz.toastType}
            />
          )}
          <QuizButton
            disabled={!quiz.selected}
            onClick={
              canGoNext
                ? onNext
                : () => quiz.answerQuestion(quiz.selected ?? undefined)
            }
          >
            {canGoNext
              ? isLastStep
                ? "Finalizar"
                : "Próxima pergunta"
              : quiz.selected
              ? "Responder"
              : "Selecione uma resposta"}
          </QuizButton>
        </div>
      </div>
    </div>
  )
}
