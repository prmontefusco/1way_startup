import { useId } from 'react'

type BrandLogoProps = { className?: string; decorative?: boolean; onDark?: boolean }

export function BrandLogo({ className = '', decorative = false, onDark = false }: BrandLogoProps) {
  const filterId = useId().replace(/:/g, '')
  return (
    <span className={`brand-logo ${className}`}>
      {onDark && (
        <svg width="0" height="0" aria-hidden="true" className="logo-filter-definitions">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              {/* Isola o azul da marca para clareá-lo, preservando o símbolo verde. */}
              <feColorMatrix
                in="SourceGraphic"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 -30 30 0 0"
                result="blueMask"
              />
              <feComposite in="blueMask" in2="SourceAlpha" operator="in" result="letterMask" />
              <feFlood floodColor="white" result="white" />
              <feComposite in="white" in2="letterMask" operator="in" result="whiteLetters" />
              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="whiteLetters" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      )}
      <img
        src="/images/1way-logo.png"
        alt={decorative ? '' : '1way'}
        width="2172"
        height="724"
        style={onDark ? { filter: `url(#${filterId})` } : undefined}
      />
    </span>
  )
}
