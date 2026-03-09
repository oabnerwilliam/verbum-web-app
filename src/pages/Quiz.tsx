import { ProgressBar } from "@/core/components/ui/ProgressBar"
import { QuizScreen } from "@/features/quiz/components/QuizScreen"
import { useQuizWizard } from "@/features/quiz/hooks/useQuizWizard"
import { FaTimes } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import { colors } from "@/core/styles/theme"
import { QuizProvider } from "@/features/quiz/contexts/QuizContext"

const LessonQuiz = () => {
  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    nextStep,
    isLastStep,
    canGoNext,
    quiz,
  } = useQuizWizard()
  const navigate = useNavigate()

  if (!currentStep) {
    return (
      <div className="flex-1 bg-background-default flex items-center justify-center">
        <p className="text-text-primary">Lição não encontrada</p>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-background-default pt-4">
      <div className="flex flex-row items-center py-4 px-6 gap-4">
        <button
          className="w-6 h-6 flex items-center justify-center"
          onClick={() => navigate("/roadmap")}
        >
          <FaTimes size={20} color={colors.text.primary} />
        </button>
        <div className="flex-1">
          <ProgressBar current={currentStepIndex + 1} total={totalSteps} />
        </div>
      </div>
      <QuizScreen
        step={currentStep}
        onNext={nextStep}
        canGoNext={canGoNext}
        isLastStep={isLastStep}
        quiz={quiz}
      />
    </div>
  )
}

export default function QuizWizard() {
  return (
    <QuizProvider>
      <LessonQuiz />
    </QuizProvider>
  )
}
