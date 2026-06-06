import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { NoteListPage } from '@/pages/NoteListPage'
import { NoteEditorPage } from '@/pages/NoteEditorPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { useUIStore } from '@/stores/uiStore'
import '@/styles/globals.css'

function App() {
  const { theme } = useUIStore()

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
      <Router>
        <div className="h-screen flex flex-col">
          <Routes>
            <Route path="/" element={<NoteListPage />} />
            <Route path="/note/:id" element={<NoteEditorPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </Router>
    </div>
  )
}

export default App
