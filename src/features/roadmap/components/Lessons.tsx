import type { Book } from "../../../core/constants/lessonsMocks"
import { Divider } from "../../../core/components/ui/Divider"
import { LessonItem } from "./Lesson"

export const Lessons = ({ books }: { books: Book[] }) => {
  return (
    <div className="w-full flex-1 pt-6 overflow-y-auto">
      <div className="flex flex-col px-6 pb-6 items-center justify-center gap-12">
        {books.map(({ name, lessons }, bookIndex) => (
          <div key={bookIndex} className="w-full">
            <div className="w-full flex flex-col items-center justify-center bg-background-default pt-4 pb-2 px-6 relative">
              <h2 className="font-sans text-[20px] font-bold text-text-secondary text-center mb-2 bg-background-default px-4 relative z-10">
                {name}
              </h2>
              <Divider />
            </div>
            <div className="w-full flex flex-col items-center justify-center gap-2 mt-4">
              {lessons.map((lesson, index) => (
                <LessonItem
                  key={`${name}-${lesson.id}-${index}`}
                  lesson={lesson}
                  index={index}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
