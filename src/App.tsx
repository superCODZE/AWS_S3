import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { AboutPage } from './pages/AboutPage'
import { CoursePage } from './pages/CoursePage'
import { GamesPage } from './pages/GamesPage'
import { HomePage } from './pages/HomePage'
import { GamePage } from './pages/GamePage'
import { NotFoundPage } from './pages/NotFoundPage'
import './App.css'

function AppLayout() {
  const { pathname } = useLocation()
  const isGamesRoute = pathname === '/jeux' || pathname.startsWith('/jeux/')
  const isShopRoute = pathname === '/jeux/boutique'

  return (
    <div id="page-top" tabIndex={-1} className={`app-shell${isGamesRoute ? ' games-shell' : ''}${isShopRoute ? ' shop-game-shell' : ''}`}>
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cours" element={<CoursePage />} />
          <Route path="/jeux" element={<GamesPage />} />
          <Route path="/jeux/:game" element={<GamePage />} />
          <Route path="/a-propos" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return <BrowserRouter><AppLayout /></BrowserRouter>
}

export default App
