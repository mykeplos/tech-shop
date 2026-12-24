import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Preloader } from './components/layout/Preloader'
import { PreloaderProvider } from './components/layout/PreloaderContext'
import { ScrollManager } from './components/layout/ScrollManager'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { HomePage } from './pages/HomePage'

// Home stays in the main bundle; the rest load on demand
const GuidePage = lazy(() => import('./pages/GuidePage').then((module) => ({ default: module.GuidePage })))
const ComparePage = lazy(() => import('./pages/ComparePage').then((module) => ({ default: module.ComparePage })))
const ModelPage = lazy(() => import('./pages/ModelPage').then((module) => ({ default: module.ModelPage })))
const ModelComparePage = lazy(() =>
  import('./pages/ModelComparePage').then((module) => ({ default: module.ModelComparePage })),
)
const RecommenderPage = lazy(() =>
  import('./pages/RecommenderPage').then((module) => ({ default: module.RecommenderPage })),
)
const TipsPage = lazy(() => import('./pages/TipsPage').then((module) => ({ default: module.TipsPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))

export default function App() {
  useSmoothScroll()

  return (
    <BrowserRouter>
      <PreloaderProvider>
        <Preloader />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/guias/:slug" element={<GuidePage />} />
                <Route path="/comparar" element={<ComparePage />} />
                <Route path="/comparar/:slug" element={<ComparePage />} />
                <Route path="/consejos" element={<TipsPage />} />
                <Route path="/recomendador" element={<RecommenderPage />} />
                <Route path="/modelos/:id" element={<ModelPage />} />
                <Route path="/comparar-modelos" element={<ModelComparePage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
        <ScrollManager />
      </PreloaderProvider>
    </BrowserRouter>
  )
}
