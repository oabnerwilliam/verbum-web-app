import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import { Navbar } from "./core/components/Navbar"
import Roadmap from "./pages/Roadmap"
import Profile from "./pages/Profile"
import Quiz from "./pages/Quiz"
import QuizResult from "./pages/QuizResult"

function App() {
  const location = useLocation()
  const showNavbar = location.pathname !== "/quiz" && location.pathname !== "/quiz/result"

  return (
    <div className="min-h-screen bg-background-default flex flex-col">
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/roadmap" replace />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/quiz/result" element={<QuizResult />} />
        </Routes>
      </main>
      {showNavbar && <Navbar />}
    </div>
  )
}

export default App
