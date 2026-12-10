export type AreaIconName = 'programs' | 'tools' | 'regulations' | 'resources'

type AreaIconProps = {
  name: AreaIconName
}

export function AreaIcon({ name }: AreaIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      fill="none"
      viewBox="0 0 32 32"
      className="area-icon"
    >
      {name === 'programs' && (
        <>
          <rect x="4" y="4" width="10" height="10" rx="2" />
          <rect x="18" y="4" width="10" height="10" rx="2" />
          <rect x="4" y="18" width="10" height="10" rx="2" />
          <rect x="18" y="18" width="10" height="10" rx="2" />
        </>
      )}
      {name === 'tools' && (
        <>
          <rect x="6" y="4" width="20" height="24" rx="3" />
          <path d="M11 10h10M11 16h3m4 0h3m-10 6h3m4 0h3" />
        </>
      )}
      {name === 'regulations' && (
        <>
          <path d="M9 4h10l5 5v18H9a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" />
          <path d="M19 4v6h6M11 15h10m-10 5h10" />
        </>
      )}
      {name === 'resources' && (
        <>
          <path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H16v23H8.5A3.5 3.5 0 0 0 5 30V7.5Z" />
          <path d="M27 7.5A3.5 3.5 0 0 0 23.5 4H16v23h7.5A3.5 3.5 0 0 1 27 30V7.5Z" />
          <path d="M10 10h2m8 0h2" />
        </>
      )}
    </svg>
  )
}
