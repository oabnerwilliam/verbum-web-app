import { useSearchParams, useNavigate } from "react-router-dom"
import { useMemo } from "react"
import { Button } from "@/core/components/ui/Button"

export default function ResultScreen() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const correctAnswers = searchParams.get("correctAnswers") || "0"
  const incorrectAnswers = searchParams.get("incorrectAnswers") || "0"
  
  const totalQuestions = useMemo(
    () => Number(correctAnswers) + Number(incorrectAnswers),
    [correctAnswers, incorrectAnswers]
  )
  const precision = useMemo(
    () => Math.round((Number(correctAnswers) / totalQuestions) * 100),
    [correctAnswers, totalQuestions]
  )

  return (
    <div className="flex-1 bg-background-default pt-4">
      <div className="flex-1 px-6 py-6 flex flex-col items-center justify-center gap-6">
        <h1 className="font-sans text-[40px] font-bold text-text-primary text-center">
          Resultado do Quiz
        </h1>

        <div className="flex flex-col items-center gap-2">
          <p className="font-sans text-[48px] font-bold text-primary-default">
            {correctAnswers} / {Number(correctAnswers) + Number(incorrectAnswers)}
          </p>
          <p className="font-sans text-body font-normal text-text-secondary">
            Acertos
          </p>
        </div>

        <div className="flex flex-col items-center">
          <p className="font-sans text-[24px] font-semibold text-text-primary">
            {precision}% de precisão
          </p>
        </div>
        <Button onClick={() => navigate("/roadmap")}>
          Voltar para o roadmap
        </Button>
      </div>
    </div>
  )
}
