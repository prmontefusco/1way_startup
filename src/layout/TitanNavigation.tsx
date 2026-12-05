import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

export function TitanNavigation() {
  const details = useRef<HTMLDetailsElement>(null)
  const { pathname, hash } = useLocation()
  const current = ['/titan-core', '/livestock', '/asset', '/verticais'].includes(pathname)

  useEffect(() => {
    if (details.current) details.current.open = false
  }, [pathname, hash])

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !details.current?.contains(event.target) &&
        details.current
      ) {
        details.current.open = false
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])

  return (
    <details
      ref={details}
      className={`titan-navigation${current ? ' is-current' : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && details.current?.open) {
          event.preventDefault()
          details.current.open = false
          details.current.querySelector('summary')?.focus()
        }
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a') && details.current) {
          details.current.open = false
        }
      }}
    >
      <summary>
        Titan
        <span className="nav-chevron" aria-hidden="true" />
      </summary>
      <ul className="titan-submenu" aria-label="Família Titan">
        <li>
          <NavLink to="/titan-core">Titan Core</NavLink>
        </li>
        <li>
          <NavLink to="/livestock">Titan Livestock</NavLink>
        </li>
        <li>
          <NavLink to="/asset">Titan Asset</NavLink>
        </li>
        <li className="titan-submenu-all">
          <NavLink to="/verticais">Explorar as verticais</NavLink>
        </li>
      </ul>
    </details>
  )
}
