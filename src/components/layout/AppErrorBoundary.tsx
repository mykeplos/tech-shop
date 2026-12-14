import { Component, type ErrorInfo, type ReactNode } from 'react'

type AppErrorBoundaryProps = {
  children: ReactNode
}

type AppErrorBoundaryState = {
  error: Error | null
}

/**
 * Catches render errors anywhere in the app so a crash shows a message instead of a blank screen.
 * Error boundaries still require a class component in React 19.
 */
export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App crashed:', error, info.componentStack)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children

    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-6 py-24">
        <h1 className="font-display text-5xl leading-none text-bone uppercase md:text-6xl">Algo falló</h1>
        <p className="text-base text-bone/70 md:text-lg">
          La página no se pudo mostrar. Recarga para intentarlo de nuevo.
        </p>
        {import.meta.env.DEV && (
          <pre className="overflow-x-auto rounded-card border border-red/40 bg-charcoal-700/60 p-4 font-mono text-sm whitespace-pre-wrap text-red-soft">
            {error.stack ?? error.message}
          </pre>
        )}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex min-h-11 w-fit items-center rounded-full bg-red px-6 font-semibold text-bone transition-colors hover:bg-red-600"
        >
          Recargar
        </button>
      </main>
    )
  }
}
