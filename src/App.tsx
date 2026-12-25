import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { CalculatorPage } from './pages/CalculatorPage'
import { ChapterWorkspace } from './pages/ChapterWorkspace'
import { Chapters } from './pages/Chapters'
import { Dashboard } from './pages/Dashboard'
import { Exam } from './pages/Exam'
import { ProgressPage } from './pages/ProgressPage'
import { Revision } from './pages/Revision'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chapitres" element={<Chapters />} />
        <Route path="/chapitres/:chapterId" element={<ChapterWorkspace />} />
        <Route path="/chapitres/:chapterId/:tab" element={<ChapterWorkspace />} />
        <Route path="/revision" element={<Revision />} />
        <Route path="/examen" element={<Exam />} />
        <Route path="/calculatrice" element={<CalculatorPage />} />
        <Route path="/progression" element={<ProgressPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
