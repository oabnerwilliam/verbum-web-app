import { FaCheckCircle, FaTimesCircle } from "react-icons/fa"
import clsx from "clsx"

export const Toast = ({
  message,
  type,
}: {
  message: string
  type: "correct" | "incorrect"
}) => {
  const isCorrect = type === "correct"
  return (
    <div
      className={clsx(
        "flex items-center justify-center gap-2 py-4 px-6 rounded-md self-stretch",
        {
          "bg-success-default": isCorrect,
          "bg-error-default": !isCorrect,
        }
      )}
    >
      {isCorrect ? (
        <FaCheckCircle size={24} color="#FFFFFF" />
      ) : (
        <FaTimesCircle size={24} color="#FFFFFF" />
      )}
      <span className="font-sans text-body font-normal text-white">{message}</span>
    </div>
  )
}
