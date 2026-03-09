import { FaCheckCircle, FaTimesCircle } from "react-icons/fa"
import { colors } from "@/core/styles/theme"
import clsx from "clsx"

export const QuizOption = ({
  children,
  onClick,
  variant = "primary",
  status,
  disabled = false,
  isCorrect = false,
  isSelected = false,
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary"
  status?: "correct" | "incorrect" | null
  disabled?: boolean
  isCorrect?: boolean
  isSelected?: boolean
}) => {
  return (
    <button
      className={clsx(
        "py-4 rounded-md px-6 flex items-start justify-center self-stretch transition-all duration-300",
        {
          "bg-success-default border-2 border-transparent": status === "correct",
          "bg-error-default border-2 border-transparent": status === "incorrect",
          "bg-primary-default scale-[1.03]": isSelected && !status,
          "border border-primary-default": variant === "primary" && !status && !isSelected,
          "bg-primary-default": variant === "secondary" && !status && !isSelected,
          "opacity-50": disabled && !isCorrect && !isSelected,
          "hover:scale-[0.97] hover:bg-surface-default cursor-pointer": !disabled && !isCorrect,
          "cursor-default": disabled || isCorrect,
        }
      )}
      onClick={onClick}
      disabled={disabled || isCorrect}
    >
      <div className="flex items-center justify-center gap-2">
        <span
          className={clsx(
            "font-sans text-body font-normal",
            variant === "primary" ? "text-text-primary" : "text-primary-text"
          )}
        >
          {children}
        </span>
        {status === "correct" && (
          <FaCheckCircle size={24} color={colors.success.text} />
        )}
        {status === "incorrect" && (
          <FaTimesCircle size={24} color={colors.error.text} />
        )}
      </div>
    </button>
  )
}
