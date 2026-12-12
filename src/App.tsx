import { BrowserRouter, Route, Routes } from 'react-router'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Preloader } from './components/layout/Preloader'
import { PreloaderProvider } from './components/layout/PreloaderContext'
import { ScrollManager } from './components/layout/ScrollManager'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { ArticlePage } from './pages/ArticlePage'
import { ComparePage } from './pages/ComparePage'
import { GuidePage } from './pages/GuidePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  useSmoothScroll()

  return (
    <BrowserRouter>
      <PreloaderProvider>
        <Preloader />
        <ScrollProgress />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/guias/:slug" element={<GuidePage />} />
              <Route path="/tips/:slug" element={<ArticlePage />} />
              <Route path="/comparar" element={<ComparePage />} />
              <Route path="/comparar/:slug" element={<ComparePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <ScrollManager />
      </PreloaderProvider>
    </BrowserRouter>
  )
}
