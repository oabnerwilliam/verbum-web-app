import clsx from "clsx"

export const Button = ({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary"
}) => {
  return (
    <button
      className={clsx(
        "py-4 px-12 rounded-lg flex items-center justify-center text-center transition-all duration-200 cursor-pointer",
        {
          "bg-surface-inverse text-text-inverse hover:opacity-90": variant === "primary",
          "bg-primary-default text-primary-text hover:opacity-90": variant === "secondary",
        }
      )}
      onClick={onClick}
    >
      <span className="font-sans text-body font-normal">{children}</span>
    </button>
  )
}
