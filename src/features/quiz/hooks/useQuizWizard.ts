import { booksMocks } from "@/core/constants/lessonsMocks"
import { useSearchParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { useQuizContext } from "../contexts/QuizContext"
import { useQuiz } from "./useQuiz"

export interface Option {
  id: number
  label: string
}

export type QuizStep = {
  question: string
  options: Option[]
  correctAnswerId: number
}

export const useQuizWizard = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [searchParams] = useSearchParams()
  const lessonId = searchParams.get("lessonId")
  const navigate = useNavigate()
  
  // TODO: Buscar a lição no backend quando o backend estiver disponível
  const book = booksMocks.find(({ lessons }) =>
    lessons.find(({ id }) => id === Number(lessonId))
  )
  const lesson = book?.lessons.find(({ id }) => id === Number(lessonId))

  const steps = lesson?.quiz ?? []
  const currentStep = steps[currentStepIndex]

  const quiz = useQuiz({
    correctAnswer:
      currentStep?.options.find(
        (option) => option.id === currentStep.correctAnswerId
      ) ?? undefined,
  })

  const { reset } = quiz

  useEffect(() => {
    reset()
  }, [currentStepIndex, reset])

  const { correctAnswers, incorrectAnswers } = useQuizContext()

  const nextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1)
    } else {
      navigate({
        pathname: "/quiz/result",
        search: `?correctAnswers=${correctAnswers.length}&incorrectAnswers=${incorrectAnswers.length}`,
      })
    }
  }

  const isLastStep = currentStepIndex === steps.length - 1
  const canGoNext = quiz.isAnswered

  return {
    lesson,
    currentStep: currentStep ?? null,
    currentStepIndex,
    totalSteps: steps.length,
    nextStep,
    isLastStep,
    canGoNext,
    quiz,
  }
}
