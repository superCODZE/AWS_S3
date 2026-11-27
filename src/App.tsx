import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { AboutPage } from './pages/AboutPage'
import { CoursePage } from './pages/CoursePage'
import { GamesPage } from './pages/GamesPage'
import { HomePage } from './pages/HomePage'
import { GamePage } from './pages/GamePage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cours" element={<CoursePage />} />
            <Route path="/jeux" element={<GamesPage />} />
            <Route path="/jeux/:game" element={<GamePage />} />
            <Route path="/a-propos" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
