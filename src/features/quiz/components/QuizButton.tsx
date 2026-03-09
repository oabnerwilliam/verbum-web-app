import clsx from "clsx"

export const QuizButton = ({
  children,
  onClick,
  disabled = false,
}: {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
}) => {
  return (
    <button
      className={clsx(
        "py-4 px-12 rounded-md flex items-center justify-center self-stretch bg-surface-inverse transition-all duration-200",
        {
          "opacity-50 cursor-not-allowed": disabled,
          "hover:scale-[0.97] cursor-pointer": !disabled,
        }
      )}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="font-sans text-body font-normal text-center text-text-inverse">
        {children}
      </span>
    </button>
  )
}
