export const ProgressBar = ({
  current,
  total,
}: {
  current: number
  total: number
}) => {
  const progressPercent = Math.min((current / total) * 100, 100)

  return (
    <div className="self-stretch py-4">
      <div className="h-5 bg-surface-default rounded-sm overflow-hidden w-full relative">
        <div
          className="h-full bg-primary-default rounded-sm transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}
