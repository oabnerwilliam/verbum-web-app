import { Lessons } from "@/features/roadmap/components/Lessons"
import { useRoadmap } from "@/features/roadmap/hooks/useRoadmap"

export default function RoadmapScreen() {
  const { books } = useRoadmap()

  return (
    <div className="bg-background-default flex-1 pt-4">
      <div className="flex-1">
        <Lessons books={books} />
      </div>
    </div>
  )
}
