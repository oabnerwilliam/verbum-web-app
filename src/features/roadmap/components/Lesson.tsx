import { useNavigate } from "react-router-dom"
import { FaHandsPraying, FaBookOpen, FaGavel, FaHeart, FaLightbulb, FaCross } from "react-icons/fa6"
import { colors } from "@/core/styles/theme"
import type { Lesson as LessonType } from "../../../core/constants/lessonsMocks"
import { LessonButton } from "./LessonButton"
import clsx from "clsx"

const themes = {
  faith: {
    icon: FaHandsPraying,
    color: colors.primary.default,
  },
  teaching: {
    icon: FaBookOpen,
    color: colors.primary.default,
  },
  justice: {
    icon: FaGavel,
    color: colors.primary.default,
  },
  love: {
    icon: FaHeart,
    color: colors.primary.default,
  },
  wisdom: {
    icon: FaLightbulb,
    color: colors.primary.default,
  },
  salvation: {
    icon: FaCross,
    color: colors.primary.default,
  },
}

export const LessonItem = ({
  lesson,
  index,
}: {
  lesson: LessonType
  index: number
}) => {
  const navigate = useNavigate()
  const theme = themes[lesson.theme as keyof typeof themes]
  const Icon = theme.icon

  return (
    <div
      key={lesson.id}
      className={clsx(
        "w-[100px] h-[100px] flex justify-center items-center",
        index % 2 === 0 ? "-translate-x-20" : "translate-x-20"
      )}
    >
      <LessonButton
        variant="secondary"
        onClick={() =>
          navigate(`/quiz?lessonId=${lesson.id}`)
        }
      >
        <Icon size={40} color={colors.primary.text} />
      </LessonButton>
    </div>
  )
}
