import { useContext } from 'react'
import { PreloaderContext, type PreloaderContextValue } from '../components/layout/PreloaderContext'

export function usePreloader(): PreloaderContextValue {
  const context = useContext(PreloaderContext)
  if (!context) throw new Error('usePreloader must be used within a PreloaderProvider')
  return context
}
