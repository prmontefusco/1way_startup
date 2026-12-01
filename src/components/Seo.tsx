import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { renderSeoHead } from '../config/seo'

export function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    // A mesma fonte alimenta o HTML pré-renderizado e a navegação sem recarregamento.
    document.head.querySelectorAll('[data-seo]').forEach((element) => element.remove())
    const template = document.createElement('template')
    template.innerHTML = renderSeoHead(pathname)
    document.head.append(template.content)
  }, [pathname])
  return null
}
