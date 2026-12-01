import { useId } from 'react'

type BrandLogoProps = { className?: string; decorative?: boolean; onDark?: boolean }

export function BrandLogo({ className = '', decorative = false, onDark = false }: BrandLogoProps) {
  const filterId = useId().replace(/:/g, '')
  return (
    <span className={`brand-logo ${className}`}>
      {
        <svg width="0" height="0" aria-hidden="true" className="logo-filter-definitions">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              {/* Preserva a silhueta original; aplica a paleta da marca por região de cor. */}
              <feColorMatrix
                in="SourceGraphic"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 30 -30 0 0"
                result="greenMask"
              />
              <feComposite in="greenMask" in2="SourceAlpha" operator="in" result="symbolMask" />
              <feFlood floodColor={onDark ? '#ffffff' : '#2f3238'} result="baseColor" />
              <feComposite in="baseColor" in2="SourceAlpha" operator="in" result="baseLogo" />
              <feFlood floodColor="#ff7a18" result="accentColor" />
              <feComposite in="accentColor" in2="symbolMask" operator="in" result="accentSymbol" />
              <feMerge>
                <feMergeNode in="baseLogo" />
                <feMergeNode in="accentSymbol" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      }
      <img
        src="/images/1way-logo.png"
        alt={decorative ? '' : '1way'}
        width="2172"
        height="724"
        style={{ filter: `url(#${filterId})` }}
      />
    </span>
  )
}
