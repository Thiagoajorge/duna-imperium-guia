import type { MouseEvent, ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import type { ExpansionId, ExpansionLayer } from '../data/types'
import { buildHashRoute, CONSULT_MODULES } from '../engine/router'
import type { AppRoute } from '../engine/router'

export interface AppShellProps {
  route: AppRoute
  onNavigate: (nextRoute: AppRoute) => void
  savedRoundStepIndex?: number
  activeExpansionIds: readonly ExpansionId[]
  availableExpansions: readonly ExpansionLayer[]
  onToggleExpansion: (expansionId: ExpansionId) => void
  children: ReactNode
}

export function AppShell({
  route,
  onNavigate,
  savedRoundStepIndex = 0,
  activeExpansionIds,
  availableExpansions,
  onToggleExpansion,
  children,
}: AppShellProps) {
  const activeModuleRef = useRef<HTMLAnchorElement | null>(null)
  const mainRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (route.mode === 'consulta' && activeModuleRef.current) {
      activeModuleRef.current.scrollIntoView?.({
        block: 'nearest',
        inline: 'nearest',
      })
    }
  }, [route])

  const handleNavClick = (nextRoute: AppRoute) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    onNavigate(nextRoute)
  }

  const handleSkipToContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    mainRef.current?.focus()
  }

  const consultDefaultRoute: AppRoute =
    route.mode === 'consulta' ? route : { mode: 'consulta', module: 'inicio' }
  const roundDefaultRoute: AppRoute =
    route.mode === 'rodada' ? route : { mode: 'rodada', stepIndex: savedRoundStepIndex }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo-principal" onClick={handleSkipToContent}>
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand-group">
            <a
              className="brand-link"
              href={buildHashRoute({ mode: 'consulta', module: 'inicio' })}
              onClick={handleNavClick({ mode: 'consulta', module: 'inicio' })}
            >
              <span className="brand-title">DUNA: IMPERIUM</span>
              <span className="brand-sub">Guia Interativo · Digital &amp; Iniciantes</span>
            </a>

            {availableExpansions.length === 0 ? (
              <span className="edition-seal">Jogo Base</span>
            ) : (
              <div className="expansion-bar" aria-label="Expansões ativas">
                <span className="edition-seal">Base</span>
                {availableExpansions.map((expansion) => {
                  const isActive = activeExpansionIds.includes(expansion.id)
                  return (
                    <button
                      key={expansion.id}
                      type="button"
                      className="chip"
                      aria-pressed={isActive}
                      onClick={() => onToggleExpansion(expansion.id)}
                    >
                      + {expansion.labelPt}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          <nav className="desktop-mode-nav" aria-label="Modos do guia">
            <a
              id="nav-mode-consulta"
              className="mode-link"
              href={buildHashRoute(consultDefaultRoute)}
              aria-current={route.mode === 'consulta' ? 'page' : undefined}
              onClick={handleNavClick(consultDefaultRoute)}
            >
              Consulta Interativa
            </a>
            <a
              id="nav-mode-rodada"
              className="mode-link"
              href={buildHashRoute(roundDefaultRoute)}
              aria-current={route.mode === 'rodada' ? 'page' : undefined}
              onClick={handleNavClick(roundDefaultRoute)}
            >
              Rodada Guiada
            </a>
          </nav>
        </div>

        {route.mode === 'consulta' && (
          <div className="module-nav-wrap">
            <nav className="module-nav" aria-label="Seções de consulta">
              {CONSULT_MODULES.map((mod) => {
                const isActive = route.module === mod.id
                const nextRoute: AppRoute = { mode: 'consulta', module: mod.id }
                return (
                  <a
                    key={mod.id}
                    id={`nav-mod-${mod.id}`}
                    ref={isActive ? activeModuleRef : undefined}
                    className="module-nav-link"
                    href={buildHashRoute(nextRoute)}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={handleNavClick(nextRoute)}
                  >
                    {mod.label}
                  </a>
                )
              })}
            </nav>
          </div>
        )}
      </header>

      <main id="conteudo-principal" ref={mainRef} tabIndex={-1} className="main-content">
        {children}
      </main>

      <footer className="site-footer">
        <span>
          Baseado no manual oficial da Galápagos e FAQ oficial de Duna: Imperium (Jogo Base).
        </span>
        <span>Material didático de apoio para iniciantes · Sem fins comerciais.</span>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Alternar modo no celular">
        <a
          className="mobile-bottom-link"
          href={buildHashRoute(consultDefaultRoute)}
          aria-current={route.mode === 'consulta' ? 'page' : undefined}
          onClick={handleNavClick(consultDefaultRoute)}
        >
          <span>Consulta</span>
          <small>Regras, Mapa &amp; FAQ</small>
        </a>
        <a
          className="mobile-bottom-link"
          href={buildHashRoute(roundDefaultRoute)}
          aria-current={route.mode === 'rodada' ? 'page' : undefined}
          onClick={handleNavClick(roundDefaultRoute)}
        >
          <span>Rodada Guiada</span>
          <small>Passo a passo</small>
        </a>
      </nav>
    </div>
  )
}
