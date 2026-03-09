import { useState } from "react"
import clsx from "clsx"

export const LessonButton = ({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary"
}) => {
  const [pressed, setPressed] = useState(false)

  const baseClasses = "w-[100px] h-[100px] rounded-full flex items-center justify-center relative transition-all duration-200 cursor-pointer"
  const variantClasses =
    variant === "primary"
      ? "bg-surface-inverse"
      : "bg-primary-default"

  return (
    <div className="relative">
      {!pressed && (
        <div
          className="absolute w-[100px] h-[100px] rounded-full bg-primary-hover top-2 left-[3px] -z-10"
        />
      )}
      <button
        className={clsx(
          baseClasses,
          variantClasses,
          pressed && "translate-x-[3px] translate-y-2"
        )}
        onClick={onClick}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        onMouseLeave={() => setPressed(false)}
      >
        {children}
      </button>
    </div>
  )
}
